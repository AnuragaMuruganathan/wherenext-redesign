// All copy and facts come from the original wherenext.travel pages.
export const CONTACT = {
  email: "info@wherenext.travel",
  phone: "+62 877 5876 2780",
  phoneHref: "tel:+6287758762780",
  whatsapp: "https://wa.me/6287758762780",
  address: "Jl. Nelayan No.30, Canggu, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
  addressShort: "Jl. Nelayan No.30, Canggu, Bali",
  maps: "https://maps.app.goo.gl/Y4HERrwyqRRL3BVa6?g_st=ic",
  instagramOasis: "https://www.instagram.com/wherenext.oasis/",
  instagram: "https://www.instagram.com/wherenext/",
};

export const NAV = [
  { id: "venue", label: "Venue" },
  { id: "facilities", label: "Facilities" },
  { id: "rooms", label: "Rooms" },
  { id: "add-ons", label: "Add-ons" },
  { id: "host", label: "Host" },
  { id: "location", label: "Location" },
  { id: "eco", label: "Eco" },
  { id: "faq", label: "FAQ" },
] as const;

export const HERO_SLIDES = [
  { img: "aerial", alt: "Aerial view of Oasis with bungalows, pool, yoga shala and solar roof among rice fields" },
  { img: "pool-sunset", alt: "Oasis pool and bamboo bungalows at sunset" },
  { img: "shala-exterior", alt: "The bamboo yoga shala at Oasis lit up at dusk" },
];

export const FACILITIES = [
  { img: "gym", title: "Fitness", text: "Private, fully equipped gym with power racks, rowers, assault bikes and a turf sled track." },
  { img: "shala-interior", title: "Yoga", text: "Bamboo shala with rice-field views, mats and props for 30." },
  { img: "ice-bath", title: "Contrast therapy", text: "Sauna at 71°C and an 8°C cold plunge." },
  { img: "dining-bar", title: "Common room", text: "Open space for meals, co-working and socialising, with chef and barista." },
  { img: "breathwork", title: "Workshops", text: "Breathwork and sound healing on the shala floor, plus a cinema for 20 with projector and stage." },
  { img: "lounge-billiards", title: "Game area", text: "Billiards, shuffleboard, ping pong and a turf badminton court." },
];

export type Room = {
  id: string;
  name: string;
  count: string;
  text: string;
  features: string[];
  views: { img: string; label: string }[];
};

export const ROOMS: Room[] = [
  {
    id: "bungalows",
    name: "Bungalows",
    count: "4 rooms",
    text: "Private king bungalows, each with its own custom bamboo bed, a pool deck with reading net and an en suite with bathtub.",
    features: ["King bed", "Private pool deck", "Bathtub & shower", "Desk & lounger"],
    views: [
      { img: "room-butterfly", label: "Butterfly" },
      { img: "room-seashell", label: "Seashell" },
      { img: "room-cocoon", label: "Cocoon" },
      { img: "room-shri-chakra", label: "Shri Chakra" },
    ],
  },
  {
    id: "premium-king",
    name: "Premium King Suite",
    count: "1 room",
    text: "Second-floor suite with floor-to-ceiling windows, a balcony over the pool and views of the yoga shala.",
    features: ["King bed", "Pool-view balcony", "Workspace", "Rain shower"],
    views: [{ img: "room-premium-king", label: "Premium King" }],
  },
  {
    id: "king",
    name: "King Suites",
    count: "5 rooms",
    text: "Custom teak king beds with a private terrace or balcony over the pool and a waterfall shower.",
    features: ["Teak king bed", "Terrace or balcony", "Waterfall shower", "Desk"],
    views: [
      { img: "room-king", label: "Black" },
      { img: "room-king-white", label: "White" },
    ],
  },
  {
    id: "shared",
    name: "Shared Suites",
    count: "3 rooms",
    text: "Two single beds (120 × 200 cm) for two guests, with a terrace or balcony over the pool.",
    features: ["2 single beds", "Pool-view terrace", "En suite shower", "Desk"],
    views: [{ img: "room-shared", label: "Shared" }],
  },
  {
    id: "quad",
    name: "Quad Shared Suite",
    count: "1 room",
    text: "Teak bunk suite for four, each bed with a privacy curtain, reading light, socket and lockable drawer.",
    features: ["4 single beds", "Privacy curtains", "Waterfall shower", "Desk"],
    views: [{ img: "room-quad", label: "Quad" }],
  },
  {
    id: "plans",
    name: "Floor plans",
    count: "2 floors",
    text: "How the rooms, shala, gym and common spaces sit across the 2,000 sqm property.",
    features: ["14 rooms", "Up to 30 guests", "2,000 sqm", "Staff areas private"],
    views: [
      { img: "plan-first", label: "First floor" },
      { img: "plan-second", label: "Second floor" },
    ],
  },
];

export const REVIEWS = [
  { name: "Danielle B", from: "Australia", title: "The staff were friendly and always helpful." },
  { name: "Cherish L", from: "Singapore", title: "Great rooms, wellness facilities and team." },
  { name: "Ronai A", from: "Germany", title: "Spotless and beautifully designed." },
];

export type AddOn = { id: string; label: string; imgs: { img: string; alt: string }[]; items: [string, string][] };

export const ADDONS: AddOn[] = [
  {
    id: "wellness",
    label: "Wellness",
    imgs: [
      { img: "yoga-class", alt: "Yoga class in the bamboo shala" },
      { img: "sound-healing", alt: "Sound healing session with singing bowls" },
      { img: "massage", alt: "Balinese massage" },
    ],
    items: [
      ["Private yoga, 60 min (1–6 guests)", "Rp1,200,000"],
      ["Breathwork & ice bath, 4 hr", "Rp480,000 pp"],
      ["Meditation & sound healing, 60 min", "Rp350,000 pp"],
      ["Private melukat at Oasis", "Rp300,000 pp"],
      ["Breathwork, 120 min (min 10)", "Rp350,000 pp"],
      ["Balinese massage, 60 min", "Rp250,000 pp"],
      ["Sports massage, 90 min", "Rp450,000 pp"],
    ],
  },
  {
    id: "trips",
    label: "Bali trips",
    imgs: [
      { img: "ubud", alt: "Ubud rice terraces" },
      { img: "nusa-penida", alt: "Swimming with a manta ray off Nusa Penida" },
      { img: "kecak", alt: "Kecak fire dance at Uluwatu at sunset" },
    ],
    items: [
      ["Ubud private car, 8 hr (5 guests)", "Rp1,000,000"],
      ["Mount Batur sunrise hike", "Rp750,000 pp"],
      ["Nusa Penida west day tour", "Rp900,000 pp"],
      ["Uluwatu temple & Kecak dance", "Rp180,000 pp"],
      ["Tirta Empul water temple melukat", "Rp500,000 pp"],
      ["Sekumpul & Fiji waterfall hike", "Rp150,000 pp"],
      ["Airport transfer", "Rp550,000 per car"],
    ],
  },
  {
    id: "food",
    label: "Food",
    imgs: [
      { img: "menu-buffet", alt: "Oasis buffet menu" },
      { img: "menu-bbq", alt: "Oasis live BBQ menu" },
      { img: "menu-canapes", alt: "Oasis canapés" },
    ],
    items: [
      ["Buffet breakfast", "Included daily"],
      ["Live BBQ (min 15)", "Rp300,000 pp"],
      ["Canapés, choose 4 (min 15)", "Rp100,000 pp"],
      ["Set menu (up to 14)", "On request"],
      ["Fruit-infused water, unlimited", "Rp150,000 / day"],
      ["Lunch & dinner by our chef", "Group add-on"],
      ["Outside drinks", "Corkage fee"],
    ],
  },
  {
    id: "entertainment",
    label: "Entertainment",
    imgs: [
      { img: "live-music", alt: "Acoustic guitarist performing at Oasis" },
      { img: "legong", alt: "Balinese Legong dancers performing at night" },
      { img: "photographer", alt: "Professional photographer" },
    ],
    items: [
      ["Acoustic live music, 90 min", "Rp8,000,000"],
      ["Sekar Jagat dance, 4 dancers", "Rp1,500,000"],
      ["Cendrawasih dance, per pair", "Rp800,000"],
      ["Joged dance, 1 dancer", "Rp400,000"],
      ["Professional photographer", "From Rp3,500,000 / hr"],
      ["Classic retreat goodie bag", "$15 USD"],
      ["Signature goodie bag with your logo", "$25 USD"],
    ],
  },
];

export type HostTab = { id: string; label: string; img: string; alt: string; title: string; text: string; rows: [string, string][]; cta: { label: string; href: string } };

export const HOST: HostTab[] = [
  {
    id: "retreats",
    label: "Retreats",
    img: "pool-sunset",
    alt: "Oasis pool and bungalows at sunset",
    title: "The whole venue, just for your group",
    text: "Exclusive hire only. Minimum stay 6 nights. Breakfast, all 14 rooms and full access to every facility included.",
    rows: [],
    cta: { label: "Enquire about dates", href: "#contact" },
  },
  {
    id: "corporate",
    label: "Corporate",
    img: "common-room",
    alt: "Oasis common room with long dining tables",
    title: "Connect, create and collaborate",
    text: "Custom team retreats in central Canggu with fast Wi-Fi, AV and wellness built in.",
    rows: [
      ["Wi-Fi", "Up to 300 Mbps throughout"],
      ["Cinema", "Tiered seating for 20, projector, stage"],
      ["Smart venue", "Control4 system, screens, speakers"],
      ["Wellness", "Breathwork, yoga, sound healing, workouts"],
      ["Planning packages", "$699 or $999 USD"],
    ],
    cta: { label: "Plan a team retreat", href: "#contact" },
  },
  {
    id: "photo",
    label: "Photo shoots",
    img: "shoot-pool",
    alt: "Model photo shoot by the Oasis pool",
    title: "Shoot at Oasis",
    text: "Sundays only, 14:00–19:00. Up to 4 models per package.",
    rows: [
      ["Outdoor space, 2 hr", "Rp1,500,000"],
      ["Yoga shala, 2 hr", "Rp2,000,000"],
      ["Private rooms, 2 hr", "Rp2,000,000"],
      ["Fitness centre, 2 hr", "Rp2,250,000"],
      ["Entire retreat centre, 6 hr", "Rp8,000,000"],
    ],
    cta: { label: "Book on WhatsApp", href: CONTACT.whatsapp },
  },
  {
    id: "hourly",
    label: "Hourly rental",
    img: "shala-exterior",
    alt: "The bamboo yoga shala at Oasis at dusk",
    title: "Rent a space by the hour",
    text: "Sundays only, 14:00–21:00. Tell us the event and date.",
    rows: [
      ["Yoga shala (up to 4)", "Rp1,000,000 / hr"],
      ["Fitness centre (up to 4)", "Rp1,125,000 / hr"],
      ["Contrast therapy (up to 4)", "Rp600,000 / hr"],
      ["Cinema, 4 hr", "Rp400,000 + Rp115,000 pp"],
      ["Common room table, 4 hr", "Rp200,000 + Rp115,000 pp"],
    ],
    cta: { label: "Book on WhatsApp", href: CONTACT.whatsapp },
  },
];

export const SEASONS: Record<string, [string, string, string][]> = {
  "2026": [
    ["Low", "Dec, Jan, Feb", "$2,300"],
    ["Regular", "Mar, Oct, Nov", "$2,500"],
    ["High", "Apr – Sep", "$2,700"],
    ["Holiday", "Dec 29 – Jan 3", "$2,700"],
  ],
  "2027": [
    ["Low", "Dec, Jan, Feb", "$2,480"],
    ["Regular", "Mar, Oct, Nov", "$2,680"],
    ["High", "Apr – Sep", "$2,880"],
    ["Holiday", "Dec 29 – Jan 3", "$2,880"],
  ],
};

export const FAQS: { q: string; a: string }[] = [
  { q: "Can we book single rooms?", a: "Oasis is rented as a whole, private venue. Daily room bookings open via Airbnb or WhatsApp three weeks before a date if no group has booked it." },
  { q: "What is included?", a: "Daily buffet breakfast, all 14 rooms and full access to the yoga shala, gym, sauna, ice bath, cinema, game area and pool, plus housekeeping, chefs and baristas." },
  { q: "What is not included?", a: "Lunch, dinner, snacks and drinks, massages, activities and tours, and transport including airport transfers." },
  { q: "How does payment work?", a: "30% at booking, 40% five months before your start date and 30% three months before. Bookings are final and payments non-refundable." },
  { q: "Check-in and check-out?", a: "Check-in from 14:00, check-out by 12:00. Early or late requests at least a week ahead, subject to availability." },
  { q: "Which groups do you host?", a: "Fitness, yoga, wellness, self-love, breathwork, meditation and manifestation retreats, business workshops, company outings and gatherings of family and friends." },
  { q: "Is the team on site?", a: "Yes, 24/7. Daily staff are on site from early morning to 10pm, with security overnight." },
  { q: "Are children welcome?", a: "Oasis is built for adults. Children may stay under our terms but are not allowed in the gym, sauna or ice bath, and there are no lifeguards or pool fencing." },
];

export const ECO = [
  { title: "Solar power", text: "64 panels make around 100 kWh on a sunny day." },
  { title: "Filtered water", text: "Free reverse-osmosis water in glass bottles, no single-use plastic." },
  { title: "Organic waste", text: "Kitchen waste composted with our partner EcoBali." },
];
