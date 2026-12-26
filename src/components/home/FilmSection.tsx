"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { Captions, CaptionsOff, Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Container } from "@/components/ui/primitives";

/** Where each part of the film starts, in seconds (from the video's own timeline). */
const CHAPTERS = [
  { t: 0, label: "Walk straight in" },
  { t: 5, label: "One photo, or the whole place" },
  { t: 12, label: "Who we are" },
  { t: 22, label: "By day and after sunset" },
  { t: 26, label: "3D property explorer" },
  { t: 34, label: "Our photographer" },
  { t: 42, label: "Italy, India and anywhere" },
  { t: 49, label: "Your website, your leads" },
  { t: 58, label: "Places we make tours for" },
  { t: 68, label: "How a project runs" },
  { t: 74.5, label: "Ask us for a quote" },
];
const LENGTH = 83.1;

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const chapterAt = (s: number) => CHAPTERS.reduce((acc, c, i) => (s >= c.t ? i : acc), 0);

/** The promo film, right under the hero: a dark band with a custom player whose timeline is split into chapters. */
export function FilmSection() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [full, setFull] = useState(false);
  const [now, setNow] = useState(0);
  const [length, setLength] = useState(LENGTH);
  const [buffered, setBuffered] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [scrubbing, setScrubbing] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [cc, setCc] = useState(true);
  const [cue, setCue] = useState("");

  const wake = useCallback(() => {
    setChrome(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setChrome(false), 2600);
  }, []);

  // captions come from a WebVTT track; the browser's own rendering is hidden and we draw them above the controls
  useEffect(() => {
    const t = video.current?.textTracks[0];
    if (!t) return;
    t.mode = "hidden";
    const onCue = () => {
      const a = t.activeCues;
      setCue(a && a.length ? (a[0] as VTTCue).text : "");
    };
    t.addEventListener("cuechange", onCue);
    return () => t.removeEventListener("cuechange", onCue);
  }, []);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (v.paused || v.ended) void v.play();
    else v.pause();
    wake();
  };

  const seekTo = (s: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(length - 0.05, s));
    setNow(v.currentTime);
    setEnded(false);
  };

  const fromPointer = (e: ReactPointerEvent | PointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * length;
  };

  const onTrackDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setScrubbing(true);
    setStarted(true);
    seekTo(fromPointer(e));
  };

  const onTrackKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: now + 5, ArrowLeft: now - 5, Home: 0, End: length - 0.1 };
    if (e.key === "PageDown" || e.key === "PageUp") {
      const i = chapterAt(now) + (e.key === "PageDown" ? 1 : now - CHAPTERS[chapterAt(now)].t > 2 ? 0 : -1);
      seekTo(CHAPTERS[Math.max(0, Math.min(CHAPTERS.length - 1, i))].t);
      e.preventDefault();
    } else if (e.key in keys) {
      seekTo(keys[e.key]);
      e.preventDefault();
    }
    wake();
  };

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frame.current?.requestFullscreen?.();
  };

  const shown = hover ?? now;
  const cur = chapterAt(now);
  const showChrome = started && (chrome || !playing || scrubbing || hover !== null);

  return (
    <section aria-labelledby="film-title" className="bg-fg text-page">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <h2 id="film-title" className="text-[clamp(28px,3.2vw,40px)]">
              See what we build, in under a minute and a half
            </h2>
            <p className="mt-4 max-w-[34rem] text-[17px] leading-7 text-page/75">
              A 360° tour, the same place by day and evening, a 3D explorer for developers, and how an enquiry reaches
              your team. Captions are on, and it plays with sound.
            </p>
          </div>

          <div
            ref={frame}
            onPointerMove={wake}
            onPointerLeave={() => playing && setChrome(false)}
            className={`group/player relative overflow-hidden bg-black ring-1 ring-page/10 ${
              full ? "flex items-center" : "rounded-[18px] shadow-[0_30px_80px_rgb(0_0_0/0.4)]"
            } ${showChrome || !playing ? "" : "cursor-none"}`}
          >
            <video
              ref={video}
              className="block aspect-video w-full"
              poster="/video/innoai-360-film-poster.webp"
              preload="none"
              playsInline
              onClick={toggle}
              onPlay={() => {
                setPlaying(true);
                setEnded(false);
                wake();
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false);
                setEnded(true);
              }}
              onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setLength(e.currentTarget.duration || LENGTH)}
              onProgress={(e) => {
                const b = e.currentTarget.buffered;
                if (b.length) setBuffered(b.end(b.length - 1));
              }}
              onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            >
              <source src="/video/innoai-360-film.mp4" type="video/mp4" />
              <track kind="captions" src="/video/innoai-360-film.en.vtt" srcLang="en" label="English" default />
              Your browser cannot play this video.
            </video>

            {/* start and replay */}
            {!started || ended ? (
              <button
                type="button"
                onClick={() => {
                  if (ended) seekTo(0);
                  toggle();
                }}
                className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors duration-200 hover:bg-black/20 focus-visible:outline-none"
                aria-label={
                  ended ? "Play the film again" : "Play the InnoAI Labs 360° film, 1 minute 23 seconds, with sound"
                }
              >
                <span className="flex items-center gap-3 rounded-full bg-accent py-2.5 pr-6 pl-2.5 text-[15px] font-semibold text-on-accent shadow-[0_14px_34px_rgb(0_0_0/0.4)] transition-transform duration-200 ease-calm group-hover:scale-[1.04] group-focus-visible:ring-4 group-focus-visible:ring-accent/40 sm:py-3 sm:pl-3 sm:text-[16px]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-fg text-accent sm:h-12 sm:w-12">
                    {ended ? (
                      <RotateCcw size={20} strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      <Play size={20} strokeWidth={2.4} aria-hidden="true" className="translate-x-[1px] fill-current" />
                    )}
                  </span>
                  {ended ? "Watch again" : "Play film"}
                  <span className="font-medium text-on-accent/65">1:23</span>
                </span>
              </button>
            ) : null}

            {/* captions */}
            {started && !ended && cc && cue ? (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 flex justify-center px-6 transition-[bottom] duration-300 ease-calm ${
                  showChrome ? "bottom-[84px] sm:bottom-[100px]" : "bottom-4 sm:bottom-7"
                }`}
              >
                <span
                  className={`max-w-[85%] rounded-[10px] bg-black/70 text-center font-medium text-white ${
                    full
                      ? "px-5 py-2.5 text-[26px] leading-9"
                      : "px-3 py-1.5 text-[14px] leading-5 sm:px-4 sm:py-2 sm:text-[17px] sm:leading-6"
                  }`}
                >
                  {cue}
                </span>
              </div>
            ) : null}

            {/* controls */}
            {started && !ended ? (
              <div
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pt-14 pb-2.5 transition-opacity duration-300 sm:px-5 sm:pb-4 ${
                  showChrome ? "opacity-100" : "pointer-events-none opacity-0"
                } focus-within:pointer-events-auto focus-within:opacity-100`}
              >
                {/* timeline: one segment per chapter */}
                <div
                  ref={track}
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek. Page up and page down jump between chapters"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(length)}
                  aria-valuenow={Math.round(now)}
                  aria-valuetext={`${clock(now)} of ${clock(length)}, ${CHAPTERS[cur].label}`}
                  onPointerDown={onTrackDown}
                  onPointerMove={(e) => {
                    const s = fromPointer(e);
                    setHover(s);
                    if (scrubbing) seekTo(s);
                  }}
                  onPointerUp={() => setScrubbing(false)}
                  onPointerLeave={() => !scrubbing && setHover(null)}
                  onKeyDown={onTrackKey}
                  className="group/track relative flex h-6 cursor-pointer touch-none items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="flex h-[5px] w-full gap-[3px] transition-[height] duration-150 group-hover/track:h-[8px]">
                    {CHAPTERS.map((c, i) => {
                      const end = CHAPTERS[i + 1]?.t ?? length;
                      const span = end - c.t;
                      const fill = Math.max(0, Math.min(1, (now - c.t) / span));
                      const buf = Math.max(0, Math.min(1, (buffered - c.t) / span));
                      const lit = hover !== null && hover >= c.t && hover < end;
                      return (
                        <div
                          key={c.t}
                          className="relative h-full overflow-hidden rounded-full bg-page/20"
                          style={{ flexGrow: span }}
                        >
                          <div className="absolute inset-y-0 left-0 bg-page/25" style={{ width: `${buf * 100}%` }} />
                          <div
                            className={`absolute inset-0 transition-colors duration-150 ${lit ? "bg-page/20" : ""}`}
                          />
                          <div className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${fill * 100}%` }} />
                        </div>
                      );
                    })}
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-accent shadow-[0_0_0_4px_rgb(242_179_27/0.25)] transition-transform duration-150 group-hover/track:scale-100 group-focus-visible/track:scale-100"
                    style={{ left: `${(now / length) * 100}%` }}
                  />
                  {hover !== null ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-full mb-3 -translate-x-1/2 rounded-[10px] bg-page px-3 py-2 text-center whitespace-nowrap text-fg shadow-[0_10px_30px_rgb(0_0_0/0.35)]"
                      style={{ left: `clamp(70px, ${(hover / length) * 100}%, calc(100% - 70px))` }}
                    >
                      <span className="block text-[13px] leading-4 font-semibold">
                        {CHAPTERS[chapterAt(hover)].label}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-4 text-fg2 tabular-nums">{clock(hover)}</span>
                    </span>
                  ) : null}
                </div>

                {/* buttons row */}
                <div className="mt-1.5 flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? "Pause" : "Play"}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {playing ? (
                      <Pause size={18} strokeWidth={2.4} aria-hidden="true" className="fill-current" />
                    ) : (
                      <Play size={18} strokeWidth={2.4} aria-hidden="true" className="translate-x-[1px] fill-current" />
                    )}
                  </button>
                  <span className="text-[13px] text-page/80 tabular-nums sm:text-[14px]">
                    {clock(shown)} <span className="text-page/45">/ {clock(length)}</span>
                  </span>
                  <span className="hidden min-w-0 truncate text-[14px] font-medium text-page sm:block">
                    <span aria-hidden="true" className="mr-3 inline-block h-3.5 w-px bg-page/30 align-[-2px]" />
                    {CHAPTERS[hover !== null ? chapterAt(hover) : cur].label}
                  </span>
                  <span className="flex-1" />
                  <button
                    type="button"
                    onClick={() => setCc((x) => !x)}
                    aria-pressed={cc}
                    aria-label="Captions"
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-page/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      cc ? "text-accent" : "text-page/85 hover:text-page"
                    }`}
                  >
                    {cc ? (
                      <Captions size={20} strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <CaptionsOff size={20} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const v = video.current;
                      if (v) v.muted = !v.muted;
                    }}
                    aria-label={muted ? "Turn sound on" : "Mute"}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-page/85 transition-colors duration-200 hover:bg-page/10 hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {muted ? (
                      <VolumeX size={20} strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <Volume2 size={20} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={fullscreen}
                    aria-label={full ? "Exit full screen" : "Full screen"}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-page/85 transition-colors duration-200 hover:bg-page/10 hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {full ? (
                      <Minimize size={19} strokeWidth={1.9} aria-hidden="true" />
                    ) : (
                      <Maximize size={19} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
