/**
 * Equirectangular panoramas served from /public/pano. Each comes in two widths:
 * 2048 loads first (and stays on phones), 4096 replaces it on larger screens.
 * They are cut down from the original 11,904 px shots of our finished tours.
 */

export interface PanoSource {
  low: string;
  high: string;
}

function pano(name: string): PanoSource {
  return { low: `/pano/${name}-2048.webp`, high: `/pano/${name}-4096.webp` };
}

export const PANOS = {
  calaAerial: pano("cala-aerial"),
  calaCourtyardDay: pano("cala-courtyard-day"),
  calaCourtyardNight: pano("cala-courtyard-night"),
  calaTerraceNight: pano("cala-terrace-night"),
  chiesaNave: pano("chiesa-nave"),
};

/** Places the hero viewer can switch between. `yaw` is the opening direction as a share of the image width. */
export const HERO_PLACES = [
  {
    id: "aerial",
    pano: PANOS.calaAerial,
    yaw: 0.36,
    pitch: -6,
    label: "Above Cala dei Balcani",
    meta: "Aerial, day",
    thumb: "/images/hero-4-coast-day.webp",
    alt: "Cala dei Balcani in Puglia from the air: white houses, a pine wood and the Adriatic Sea",
  },
  {
    id: "nave",
    pano: PANOS.chiesaNave,
    yaw: 0.5,
    pitch: 4,
    label: "Spirito Santo, the nave",
    meta: "Interior",
    thumb: "/images/hero-3-church-nave.webp",
    alt: "The white baroque nave of Chiesa dello Spirito Santo, looking down to the main altar",
  },
  {
    id: "terrace",
    pano: PANOS.calaTerraceNight,
    yaw: 0.5,
    pitch: 0,
    label: "The terrace after sunset",
    meta: "Evening",
    thumb: "/images/hero-2-terrace-evening.webp",
    alt: "The stone terrace at Cala dei Balcani at night, under strings of lights with a white gazebo",
  },
] as const;

export type HeroPlace = (typeof HERO_PLACES)[number];
