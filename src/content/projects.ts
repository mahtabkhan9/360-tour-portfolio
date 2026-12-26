import { PANOS, type PanoSource } from "./panoramas";

/**
 * Finished projects. Every figure here comes from the project's own source
 * (Tour-Virtuale/README.md, Chiesa-Spirito-Santo-Botrugno/README.md, the team portfolio).
 * Do not round them up.
 */

export interface Project {
  slug: string;
  name: string;
  place: string;
  kind: string;
  /** One line for cards. */
  summary: string;
  /** The brief, in two or three sentences. */
  brief: string;
  cover: string;
  coverAlt: string;
  pano?: PanoSource;
  panoYaw?: number;
  facts: { label: string; value: string }[];
  built: { title: string; body: string }[];
  gallery: { src: string; alt: string; caption: string }[];
  links: { label: string; href: string }[];
  /** The live experience shown in the in-page player. */
  embed: string;
  credit?: string;
  /** A wider image for the case study header when it differs from the 4:3 card cover. */
  heroImage?: string;
  /** What a client of the same kind would take from this project. */
  takeaway: { sector: string; body: string };
}

export const PROJECTS: Project[] = [
  {
    slug: "cala-dei-balcani",
    name: "Cala dei Balcani",
    place: "Santa Cesarea Terme, Puglia, Italy",
    kind: "Wedding and event venue",
    summary: "A clifftop venue you can walk by day and again after sunset",
    brief:
      "A wedding venue above the Adriatic, spread over a pine wood, an old watchtower, vaulted halls and terraces. Couples plan from other countries, so the tour had to show how the spaces connect and how they look when the lights come on.",
    cover: "/images/hero-4-coast-day.webp",
    coverAlt: "Aerial view over the pine wood and the white town of Santa Cesarea Terme to the sea",
    pano: PANOS.calaAerial,
    panoYaw: 0.36,
    facts: [
      { label: "Places by day", value: "46" },
      { label: "Places by night", value: "41" },
      { label: "Languages", value: "5" },
      { label: "Source panoramas", value: "12,000 px" },
    ],
    built: [
      {
        title: "Two tours, one link",
        body: "A day tour and a separate night tour with its own places, names and route. Guests switch from the welcome screen or from inside the tour.",
      },
      {
        title: "Walk-to points",
        body: "Round pins stand where you can walk next. Tapping one pushes the view forward while the next place loads underneath.",
      },
      {
        title: "Galleries and a plan",
        body: "Extra photos for the places that need them, an aerial view, an area list and a contact card for wedding inquiries.",
      },
      {
        title: "Italian, English, French, Spanish, German",
        body: "Every label and menu in five languages, so a couple in Munich and a planner in Paris read the same tour.",
      },
      {
        title: "No platform behind it",
        body: "A script cuts each 12,000 px panorama into tiles. The whole tour is a folder of files that runs from any static host, with no subscription.",
      },
    ],
    gallery: [
      {
        src: "/images/hero-1-tower-dusk.webp",
        alt: "The watchtower at dusk with chairs set for a ceremony and the moon over the sea",
        caption: "The tower at dusk, from the night tour",
      },
      {
        src: "/images/hero-2-terrace-evening.webp",
        alt: "A stone terrace at night under strings of lights with a white gazebo",
        caption: "The terrace, evening set",
      },
      {
        src: "/images/plate-cala-dei-balcani-adriatic.webp",
        alt: "View from the venue over the pine wood to the Adriatic Sea",
        caption: "Over the pine wood to the sea",
      },
    ],
    links: [{ label: "Open the tour", href: "https://aiinno-labs.github.io/Tour-Virtuale/" }],
    embed: "https://aiinno-labs.github.io/Tour-Virtuale/",
    takeaway: {
      sector: "For wedding venues, resorts and banquet halls",
      body: "Families planning a wedding often choose the venue from another city or another country. A day and evening tour answers the two questions they ask first: how big is it, and what does it look like at night.",
    },
  },
  {
    slug: "chiesa-spirito-santo",
    name: "Chiesa dello Spirito Santo",
    place: "Botrugno, Lecce, Italy",
    kind: "Historic church",
    summary: "A baroque church explored from the door to the altar, with the details up close",
    brief:
      "A carved stone church whose best parts are small: altars, a painted vault, statues in side chapels. The tour lets visitors stand in each chapel and then open close-up photos and short videos of what is in front of them.",
    cover: "/images/tour-chiesa-spirito-santo-aerial.webp",
    coverAlt: "The Chiesa dello Spirito Santo in Botrugno seen from above",
    pano: PANOS.chiesaNave,
    panoYaw: 0.5,
    facts: [
      { label: "Places", value: "9" },
      { label: "Languages", value: "2" },
      { label: "Floor plan", value: "Live" },
      { label: "Media per place", value: "Photo + video" },
    ],
    built: [
      {
        title: "A gallery for each chapel",
        body: "Close-up photos and videos open full screen from the place you are standing in, with keyboard and swipe controls.",
      },
      {
        title: "A plan that follows you",
        body: "The floor plan marks every place, shades the ones already visited and draws a cone for the way you are looking.",
      },
      {
        title: "The church's history",
        body: "A history video with subtitles at the entrance, and the parish's own text on the welcome screen.",
      },
      {
        title: "Italian and English",
        body: "Visitors pick a language once and the tour remembers it. A place can be opened directly by its own link.",
      },
    ],
    gallery: [
      {
        src: "/images/hero-3-church-nave.webp",
        alt: "The white baroque nave looking down to the main altar",
        caption: "The nave",
      },
      {
        src: "/images/plate-chiesa-star-vault.webp",
        alt: "The painted ceiling of the church seen from directly below",
        caption: "The vault, looking straight up",
      },
      {
        src: "/images/plate-chiesa-baroque-altar.webp",
        alt: "The main altar in carved Lecce stone",
        caption: "The main altar",
      },
    ],
    links: [{ label: "Open the tour", href: "https://chiesa-spirito-santo-botrugno.vercel.app/" }],
    embed: "https://chiesa-spirito-santo-botrugno.vercel.app/",
    takeaway: {
      sector: "For temples, churches, museums and heritage buildings",
      body: "Heritage sites draw visitors who arrive knowing nothing about them. A tour with close-ups and history in their own language does the explaining before and after the visit.",
    },
  },
  {
    slug: "fisher-island",
    name: "The Mansions on Fisher Island",
    place: "Fisher Island, Miami, USA",
    kind: "Luxury residences",
    summary: "A 3D property explorer that goes from the island to one floor of one home",
    brief:
      "A luxury residential project sold to buyers who rarely fly in for a first look. The explorer starts with a flyby of the estate, lets buyers pick a residence and a floor, and ends with a guided virtual tour and a request for a visit.",
    cover: "/images/mansions-aerial-card.webp",
    heroImage: "/images/mansions-aerial.webp",
    coverAlt: "The Fisher Island residences from the air, with the marina and the bay behind",
    facts: [
      { label: "Views", value: "3D flyby" },
      { label: "Floor plans", value: "Interactive" },
      { label: "Languages", value: "2" },
      { label: "Leads", value: "Visit requests" },
    ],
    built: [
      {
        title: "Flyby to front door",
        body: "Buyers orbit the estate, click a residence and drop into its floor plans, without a page load between steps.",
      },
      {
        title: "Plans you can click",
        body: "Every floor plan is drawn in SVG, so rooms highlight under the cursor and link to the matching view.",
      },
      {
        title: "A guide and a next step",
        body: "An audio and video assistant walks buyers through the highlights, and a schedule-a-tour flow turns interest into a qualified lead.",
      },
      {
        title: "Edited by the sales team",
        body: "Content sits in a CMS in English and Russian, so the team updates prices and copy without touching code.",
      },
    ],
    gallery: [
      {
        src: "/images/mansions-residence-pool.webp",
        alt: "A white residence with a rooftop pergola, seen across the lit pool in the evening",
        caption: "A residence across the pool, evening",
      },
      {
        src: "/images/mansions-residence-dusk.webp",
        alt: "A three-storey residence with lit balconies and a pergola under a pink dusk sky",
        caption: "The street side at dusk",
      },
    ],
    links: [
      { label: "Explore in 3D", href: "https://mansions.vexos.app/en/3d/" },
      {
        label: "Virtual tour",
        href: "https://apartment-tours.smartorange.com.ua/en/english-mension-fisher-island-lot7/?scene=0",
      },
    ],
    embed: "https://mansions.vexos.app/en/3d/",
    takeaway: {
      sector: "For developers and channel partners",
      body: "A tower sold to buyers abroad has the same problem: the buyer is in another time zone and the flat may not exist yet. An explorer built from your renders and plans lets them choose the unit before the site visit.",
    },
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
