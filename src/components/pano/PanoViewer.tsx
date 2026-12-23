"use client";

import { useEffect, useRef, useState } from "react";
import type { PanoSource } from "@/content/panoramas";
import { Bearing } from "@/components/ui/Bearing";

/**
 * A small equirectangular 360° viewer on three.js.
 *
 * - One layer: switching `layers[0]` crossfades to the new panorama while the
 *   camera turns to the new opening direction.
 * - Two layers: `blend` (0 → 1) moves a vertical split across the view from the
 *   left, layer 1 on its left and layer 0 on its right. Used for day / evening.
 * - Drag (mouse or touch) to look around. Vertical swipes on touch screens still
 *   scroll the page, so the viewer never traps a visitor on a phone.
 * - Renders only while on screen; slow auto-rotate unless reduced motion is set.
 */

interface Props {
  layers: PanoSource[];
  blend?: number;
  /** Opening direction as a share of the image width (0.5 = the image centre). */
  yaw?: number;
  /** Opening pitch in degrees, negative looks down. */
  pitch?: number;
  autoRotate?: boolean;
  /** Vertical field of view in degrees on landscape screens. */
  fov?: number;
  className?: string;
  /** Show the bearing readout in the bottom-left corner. */
  hud?: boolean;
  hudLabel?: string;
  hudPlacement?: "bottom-left" | "top-right" | "top-left";
  onReady?: () => void;
  priority?: boolean;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Textures stay in their stored (sRGB) encoding and are written out unchanged,
// so the colours match the photos exactly.
const FRAG = /* glsl */ `
  uniform sampler2D t0;
  uniform sampler2D t1;
  uniform float mixv;
  uniform float wipe;
  uniform float resX;
  varying vec2 vUv;
  void main() {
    vec4 a = texture2D(t0, vUv);
    vec4 b = texture2D(t1, vUv);
    // Wipe mode: layer 1 left of the split line, layer 0 right of it.
    float m = wipe > 0.5 ? 1.0 - step(mixv * resX, gl_FragCoord.x) : mixv;
    gl_FragColor = vec4(mix(a.rgb, b.rgb, m), 1.0);
  }
`;

const EASE = (t: number) => 1 - Math.pow(1 - t, 4);

export function PanoViewer({
  layers,
  blend = 0,
  yaw = 0.5,
  pitch = 0,
  autoRotate = true,
  fov = 70,
  className = "",
  hud = false,
  hudLabel,
  hudPlacement = "bottom-left",
  onReady,
  priority = false,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const bearingRef = useRef<{ set: (deg: number) => void } | null>(null);
  const apiRef = useRef<{
    setLayers: (l: PanoSource[], yaw: number, pitch: number) => void;
    setBlend: (b: number) => void;
  } | null>(null);
  const [ready, setReady] = useState(false);
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  // Keep the first props for the initial mount; later changes go through apiRef.
  const initial = useRef({ layers, blend, yaw, pitch, autoRotate, fov });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const init = initial.current;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x16140f, 1);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(init.fov, 1, 1, 1100);
      const geometry = new THREE.SphereGeometry(500, 96, 48);
      geometry.scale(-1, 1, 1);

      const blank = new THREE.DataTexture(new Uint8Array([22, 20, 15, 255]), 1, 1);
      blank.needsUpdate = true;
      const uniforms = {
        t0: { value: blank as InstanceType<typeof THREE.Texture> },
        t1: { value: blank as InstanceType<typeof THREE.Texture> },
        mixv: { value: 0 },
        wipe: { value: init.layers.length > 1 ? 1 : 0 },
        resX: { value: 1 },
      };
      const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG });
      scene.add(new THREE.Mesh(geometry, material));

      const maxTex = renderer.capabilities.maxTextureSize;
      const wantHigh = maxTex >= 4096 && window.innerWidth >= 768;
      const anisotropy = renderer.capabilities.getMaxAnisotropy();
      const loader = new THREE.TextureLoader();
      const cache = new Map<string, InstanceType<typeof THREE.Texture>>();

      const load = (url: string) =>
        new Promise<InstanceType<typeof THREE.Texture>>((resolve, reject) => {
          const hit = cache.get(url);
          if (hit) return resolve(hit);
          loader.load(
            url,
            (tex) => {
              tex.anisotropy = anisotropy;
              tex.generateMipmaps = true;
              tex.minFilter = THREE.LinearMipmapLinearFilter;
              cache.set(url, tex);
              resolve(tex);
            },
            undefined,
            reject,
          );
        });

      /** Loads the small file, then quietly upgrades the slot to the large one. */
      const loadInto = async (src: PanoSource, assign: (t: InstanceType<typeof THREE.Texture>) => void) => {
        const low = await load(src.low);
        if (disposed) return low;
        assign(low);
        if (wantHigh) {
          load(src.high)
            .then((high) => {
              if (!disposed) assign(high);
            })
            .catch(() => {});
        }
        return low;
      };

      // View state. `lon` is a share of the image width, `lat` is degrees.
      let lon = init.yaw;
      let lat = init.pitch;
      let targetLon = lon;
      let targetLat = lat;
      let fovNow = init.fov;
      let lastInteract = -Infinity;
      let visible = true;
      let dirty = true;
      let frame = 0;
      let last = performance.now();

      // Slot handling: which source each uniform currently shows.
      let current = init.layers;
      let transition: { start: number; dur: number; fromLon: number; toLon: number; fromLat: number; toLat: number } | null =
        null;

      const assign0 = (t: InstanceType<typeof THREE.Texture>) => {
        uniforms.t0.value = t;
        dirty = true;
      };
      const assign1 = (t: InstanceType<typeof THREE.Texture>) => {
        uniforms.t1.value = t;
        dirty = true;
      };

      const first = loadInto(init.layers[0], assign0);
      const second = init.layers[1] ? loadInto(init.layers[1], assign1) : Promise.resolve(null);
      uniforms.mixv.value = init.layers[1] ? init.blend : 0;
      Promise.all([first, second])
        .then(() => {
          if (disposed) return;
          setReady(true);
          onReadyRef.current?.();
        })
        .catch(() => {});

      apiRef.current = {
        setBlend(b) {
          uniforms.mixv.value = b;
          dirty = true;
        },
        setLayers(next, nextYaw, nextPitch) {
          if (next.length !== 1 || next[0].low === current[0].low) return;
          current = next;
          load(next[0].low).then((tex) => {
            if (disposed || current !== next) return;
            if (transition) transition = finishTransition();
            uniforms.t1.value = tex;
            uniforms.mixv.value = 0;
            // Turn the shortest way round to the new opening direction.
            let d = nextYaw - (lon % 1);
            if (d > 0.5) d -= 1;
            if (d < -0.5) d += 1;
            transition = {
              start: performance.now(),
              dur: reduceMotion ? 1 : 900,
              fromLon: lon,
              toLon: lon + d,
              fromLat: lat,
              toLat: nextPitch,
            };
            if (wantHigh) {
              load(next[0].high)
                .then((high) => {
                  if (disposed || current !== next) return;
                  if (transition) uniforms.t1.value = high;
                  else uniforms.t0.value = high;
                  dirty = true;
                })
                .catch(() => {});
            }
          });
        },
      };

      const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        uniforms.resX.value = renderer.domElement.width;
        camera.aspect = w / h;
        // Portrait screens get a wider vertical view so they still see the horizon.
        fovNow = camera.aspect < 1 ? Math.min(95, init.fov + 20) : init.fov;
        camera.fov = fovNow;
        camera.updateProjectionMatrix();
        dirty = true;
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          last = performance.now();
          dirty = true;
        }
      });
      io.observe(host);

      // Pointer drag. Degrees per pixel scale with the field of view, so a drag
      // across the whole view turns it by about one view width.
      let dragging = false;
      let px = 0;
      let py = 0;
      let pointerType = "mouse";
      let decided = false;
      const el = renderer.domElement;
      el.style.touchAction = "pan-y";
      el.style.cursor = "grab";

      const down = (e: PointerEvent) => {
        dragging = true;
        decided = e.pointerType === "mouse";
        pointerType = e.pointerType;
        px = e.clientX;
        py = e.clientY;
        lastInteract = performance.now();
        if (pointerType === "mouse") {
          el.setPointerCapture(e.pointerId);
          el.style.cursor = "grabbing";
        }
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - px;
        const dy = e.clientY - py;
        if (!decided) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          // On touch, a mostly vertical gesture belongs to the page scroll.
          if (Math.abs(dy) > Math.abs(dx)) {
            dragging = false;
            return;
          }
          decided = true;
        }
        px = e.clientX;
        py = e.clientY;
        const degPerPx = fovNow / host.clientHeight;
        targetLon -= (dx * degPerPx) / 360;
        targetLat = Math.max(-80, Math.min(80, targetLat + dy * degPerPx));
        lastInteract = performance.now();
        transition = transition ? finishTransition() : null;
      };
      const up = (e: PointerEvent) => {
        dragging = false;
        el.style.cursor = "grab";
        if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
      };
      const key = (e: KeyboardEvent) => {
        const step = e.shiftKey ? 0.05 : 0.0125;
        if (e.key === "ArrowLeft") targetLon -= step;
        else if (e.key === "ArrowRight") targetLon += step;
        else if (e.key === "ArrowUp") targetLat = Math.min(80, targetLat + 5);
        else if (e.key === "ArrowDown") targetLat = Math.max(-80, targetLat - 5);
        else return;
        e.preventDefault();
        lastInteract = performance.now();
      };
      el.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      host.addEventListener("keydown", key);

      function finishTransition() {
        if (uniforms.t1.value !== blank && current.length === 1) {
          uniforms.t0.value = uniforms.t1.value;
          uniforms.mixv.value = 0;
        }
        return null;
      }

      const target = new THREE.Vector3();
      const render = (now: number) => {
        frame = requestAnimationFrame(render);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!visible || document.hidden) return;

        if (transition) {
          const t = Math.min(1, (now - transition.start) / transition.dur);
          const k = EASE(t);
          uniforms.mixv.value = k;
          lon = targetLon = transition.fromLon + (transition.toLon - transition.fromLon) * k;
          lat = targetLat = transition.fromLat + (transition.toLat - transition.fromLat) * k;
          if (t >= 1) transition = finishTransition();
          dirty = true;
        } else {
          const idle = now - lastInteract > 4000;
          if (init.autoRotate && !reduceMotion && idle && !dragging) {
            targetLon += dt / 240; // one full turn every four minutes
          }
          const nl = lon + (targetLon - lon) * Math.min(1, dt * 10);
          const nt = lat + (targetLat - lat) * Math.min(1, dt * 10);
          if (Math.abs(nl - lon) > 1e-6 || Math.abs(nt - lat) > 1e-4) dirty = true;
          lon = nl;
          lat = nt;
        }

        if (!dirty) return;
        dirty = false;
        const phi = 2 * Math.PI * lon;
        const theta = (lat * Math.PI) / 180;
        target.set(Math.cos(theta) * Math.cos(phi), Math.sin(theta), Math.cos(theta) * Math.sin(phi));
        camera.lookAt(target);
        renderer.render(scene, camera);
        bearingRef.current?.set((((lon % 1) + 1) % 1) * 360);
      };
      frame = requestAnimationFrame(render);

      cleanup = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        el.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        host.removeEventListener("keydown", key);
        cache.forEach((t) => t.dispose());
        blank.dispose();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        el.remove();
        apiRef.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    apiRef.current?.setLayers(layers, yaw, pitch);
  }, [layers, yaw, pitch]);

  useEffect(() => {
    apiRef.current?.setBlend(blend);
  }, [blend]);

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-ink outline-none ${className}`}
      tabIndex={0}
      role="region"
      aria-roledescription="360° viewer"
      aria-label={hudLabel ? `360° view: ${hudLabel}. Drag or use the arrow keys to look around.` : "360° view. Drag or use the arrow keys to look around."}
      data-ready={ready}
      data-priority={priority}
    >
      {hud ? (
        <div
          className={`pointer-events-none absolute z-10 flex ${
            hudPlacement === "top-right"
              ? "top-4 right-4 sm:top-6 sm:right-6"
              : hudPlacement === "top-left"
                ? "top-4 left-4 sm:top-6 sm:left-6"
                : "bottom-4 left-4 sm:bottom-6 sm:left-6"
          }`}
        >
          <div className="flex items-center gap-3 rounded-[10px] border border-white/15 bg-ink/45 px-3 py-2 text-on-image backdrop-blur-md">
            <Bearing controlRef={bearingRef} />
            {hudLabel ? <span className="hidden text-[13px] text-on-image-2 sm:inline">{hudLabel}</span> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
