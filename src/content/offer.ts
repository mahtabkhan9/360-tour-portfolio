/**
 * What we sell, who we sell it to (anywhere in the world), how a project runs, and the
 * questions clients ask. Written for the owner or the sales head, not for
 * photographers: plain words, "you / your place", no jargon.
 */

export interface Sector {
  id: string;
  name: string;
  short: string;
  problem: string;
  answer: string;
  includes: string[];
  image: string;
  imageAlt: string;
  /** Where the picture really comes from. Not every picture is from a project in that sector. */
  imageCaption: string;
  proof?: { slug: string; label: string };
}

export const SECTORS: Sector[] = [
  {
    id: "real-estate",
    name: "Developers and sample flats",
    short: "Let buyers abroad walk the sample flat before the site visit",
    problem:
      "A good share of buyers for a new residential project live in another city or another country. They shortlist from photos, then wait months for a trip home to see the flat.",
    answer:
      "Shoot the sample flat, the clubhouse and the view from the floors you are selling. If the tower is still going up, we build an explorer from your renders and plans instead.",
    includes: [
      "Sample flat tour, room by room",
      "Amenities, clubhouse and the approach road",
      "Floor plans linked to the tour",
      "Unit picker for towers still under construction",
      "A visit request that reaches your sales team",
    ],
    image: "/images/mansions-aerial-card.webp",
    imageAlt: "The Fisher Island estate from the air: residences, a marina and a lake on the golf course",
    imageCaption: "The estate flyby in the Fisher Island explorer, Miami",
    proof: { slug: "fisher-island", label: "See the Fisher Island explorer" },
  },
  {
    id: "hospitality",
    name: "Hotels, resorts and homestays",
    short: "Show each room category and the pool before guests pay",
    problem:
      "Weekend guests from the city compare five resorts in one evening. Listing photos all look alike, and the room they get rarely matches the one in the picture.",
    answer:
      "A tour of every room category, the pool, the restaurant and the grounds, with your booking button inside it.",
    includes: [
      "One place per room category",
      "Pool, restaurant, lawns and the view",
      "Evening shots for the dinner and the bonfire",
      "Your booking engine linked from the tour",
    ],
    image: "/images/hero-2-terrace-evening.webp",
    imageAlt: "A lit terrace with a gazebo at night",
    imageCaption: "The terrace at Cala dei Balcani, evening tour",
  },
  {
    id: "venues",
    name: "Wedding and event venues",
    short: "Show the hall by day and with the lights on",
    problem:
      "Families and planners want to see the hall set for a function, the lawn after sunset and where the cars will park. One visit is rarely enough for everyone who decides.",
    answer:
      "The same spaces shot twice, in daylight and at night, linked into one tour that the whole family can open on WhatsApp.",
    includes: [
      "Day and evening versions of every space",
      "Halls, lawns, dining and the bridal room",
      "Arrival, parking and the drive in",
      "Capacity and setup notes on each place",
    ],
    image: "/images/hero-1-tower-dusk.webp",
    imageAlt: "An outdoor ceremony set beside a stone tower at dusk",
    imageCaption: "Ceremony lawn at Cala dei Balcani, night tour",
    proof: { slug: "cala-dei-balcani", label: "See the Cala dei Balcani tour" },
  },
  {
    id: "workspaces",
    name: "Offices and coworking",
    short: "Let teams shortlist your floor from their laptops",
    problem:
      "Companies choosing a managed office shortlist from a spreadsheet of options. The ones they can see properly are the ones that get the site visit.",
    answer:
      "A tour of each floor plate, the cabins, meeting rooms and cafeteria, with the seat count on each space.",
    includes: [
      "Each floor plate and cabin type",
      "Meeting rooms, phone booths and cafeteria",
      "Reception, parking and the lift lobby",
      "A tour request form for your leasing team",
    ],
    image: "/images/sector-offices-coworking.webp",
    imageAlt: "An open-plan coworking floor with desks, a lounge and tall windows",
    imageCaption: "Example: an open-plan coworking floor",
  },
  {
    id: "campuses",
    name: "Schools and colleges",
    short: "Let parents see the campus before admissions open",
    problem:
      "Parents compare schools long before they can visit, and students for colleges and hostels often come from other states.",
    answer:
      "Classrooms, labs, the library, sports grounds and the hostel, in English and the languages your families read.",
    includes: [
      "Classrooms, labs and the library",
      "Sports grounds, transport and the canteen",
      "Hostel rooms and common areas",
      "Labels in English, Kannada and Hindi",
    ],
    image: "/images/sector-schools-colleges.webp",
    imageAlt: "A bright classroom with rows of wooden desks and a chalkboard",
    imageCaption: "Example: a school classroom",
  },
  {
    id: "heritage",
    name: "Temples, churches and heritage",
    short: "Show the details up close, with the history beside them",
    problem:
      "The best parts of a heritage building are small and high up, and most visitors leave without seeing them or knowing what they were.",
    answer:
      "A walk through the building with close-up photos and short videos of the carvings, paintings and altars, and the history in the visitor's language.",
    includes: [
      "Every hall and shrine",
      "Close-ups of carvings and paintings",
      "History text or video at the entrance",
      "A floor plan that shows where you stand",
    ],
    image: "/images/hero-3-church-nave.webp",
    imageAlt: "The nave of a baroque church",
    imageCaption: "The nave of the Chiesa dello Spirito Santo",
    proof: { slug: "chiesa-spirito-santo", label: "See the Spirito Santo tour" },
  },
];

export interface Service {
  id: string;
  name: string;
  line: string;
  body: string;
  points: string[];
  proof?: { slug: string; label: string };
}

export const SERVICES: Service[] = [
  {
    id: "tour",
    name: "360° virtual tour",
    line: "Every important space, linked so people can walk from one to the next",
    body: "We stand the camera at each point a visitor would stop, then join the places with walk-to markers. Visitors drag to look around and tap to move, on a phone or a laptop, without an app.",
    points: [
      "Walk-to markers between places",
      "Place list and floor plan",
      "Photo galleries where they help",
      "Opens in any browser, works with touch and pinch",
    ],
    proof: { slug: "cala-dei-balcani", label: "46 places by day" },
  },
  {
    id: "day-evening",
    name: "Day and evening tour",
    line: "The same spaces in daylight and with the lights on",
    body: "A hall, a lawn or a pool looks completely different after sunset. We shoot both and give the evening its own route, so visitors switch between them inside the tour.",
    points: [
      "Two shoots, one tour",
      "A day / evening switch on every screen",
      "Evening route can differ from the day one",
    ],
    proof: { slug: "cala-dei-balcani", label: "41 places by night" },
  },
  {
    id: "explorer",
    name: "3D property explorer",
    line: "For projects with many units, built from renders and plans",
    body: "Buyers start from the whole project, pick a tower, a floor and a unit, then step inside. It works before construction ends, because it is built from your architect's files.",
    points: [
      "Flyby of the project",
      "Clickable towers, floors and units",
      "Floor plans that link to views",
      "Content your sales team can edit",
    ],
    proof: { slug: "fisher-island", label: "Fisher Island explorer" },
  },
  {
    id: "web",
    name: "Your site, your leads",
    line: "The tour on your domain, with an inquiry flow wired to your team",
    body: "We are software engineers, so the tour does not stop at a link. It can sit on your own domain, inside your website, and send each inquiry to the email, WhatsApp number or CRM your team already uses.",
    points: [
      "Your domain or an embed in your site",
      "Inquiry and visit forms",
      "Leads to email, WhatsApp or your CRM",
      "Visit counts per place",
    ],
  },
  {
    id: "languages",
    name: "In your visitors' languages",
    line: "Every label, menu and description translated",
    body: "Visitors pick a language once and the tour remembers it. English, Kannada and Hindi for local families, more for buyers and guests from abroad.",
    points: ["Any number of languages", "Remembered between visits", "Direct links to a place in a language"],
    proof: { slug: "cala-dei-balcani", label: "5 languages" },
  },
];

export const PROCESS = [
  {
    title: "Tell us about the place",
    body: "What it is, where it is, roughly how many spaces, and who you want to see it. A message or a call is enough.",
  },
  {
    title: "Site walk and a written quote",
    body: "We walk the place with you and mark every point where the camera will stand. You get a quote that lists those places, so you know exactly what you are paying for.",
  },
  {
    title: "The shoot",
    body: "We work around your guests, residents or construction schedule. Evening shots are taken after sunset, once the lights are set.",
  },
  {
    title: "Build and review",
    body: "We prepare the panoramas, link the places, write the labels and set up the inquiry form. You check everything on a private link before anyone else sees it.",
  },
  {
    title: "Go live",
    body: "The tour goes on your domain or inside your website. You get the share link for WhatsApp and ads, the embed code and the files themselves.",
  },
];

export const PRICE_FACTORS = [
  { factor: "Number of places", note: "Each point where the camera stands. This drives most of the price." },
  { factor: "Day only, or day and evening", note: "The evening set is a second shoot of the same spaces." },
  { factor: "Plans, galleries and video", note: "A floor plan, close-up photos and short clips for the places that need them." },
  { factor: "Languages", note: "Every label and description, translated and checked for each language." },
  { factor: "3D explorer or unit data", note: "For projects with towers, floors and units built from renders." },
  { factor: "Lead flow and hosting", note: "Forms wired to your team, your domain, and where the files live." },
];

export const FAQ = [
  {
    q: "Do visitors need an app or a VR headset?",
    a: "No. The tour opens in any browser on a phone, tablet or computer. Visitors tap a link and drag to look around.",
  },
  {
    q: "Is there a monthly fee to keep the tour online?",
    a: "Not from a tour platform. The tours we build are a folder of images and code that runs from any static host, and you receive the files. The only running cost is hosting, which you can keep on your own account.",
  },
  {
    q: "How many places will my property need?",
    a: "It depends on how people move through it. A church we shot needed 9 places; a clifftop wedding venue needed 46 by day and 41 by night. We count them with you on the site walk, before you get a quote.",
  },
  {
    q: "Our building is not finished. Can we still have a tour?",
    a: "Yes. We build a 3D explorer from your renders and floor plans, as we did for the Fisher Island residences, and add a 360° tour of the sample flat once it is ready.",
  },
  {
    q: "Can it go on our website, listings and ads?",
    a: "Yes. You get a share link for WhatsApp, email and ads, a small embed code for your website, and the option to host it on your own domain.",
  },
  {
    q: "How do inquiries reach us?",
    a: "The inquiry form inside the tour sends each request to the email, WhatsApp number or CRM you choose, with the place the visitor was looking at.",
  },
  {
    q: "Can we update the tour later?",
    a: "Yes. A renovated room can be shot again and swapped in, and labels and prices can be changed without rebuilding the tour.",
  },
  {
    q: "Where do you work?",
    a: "Anywhere. Our team is based in Bengaluru (Bangalore), India, and our live tours are of places in Italy and the United States. Tell us where your place is and we will say how we would cover it.",
  },
];
