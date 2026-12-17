/*
 * Client reviews and logos, shared by the testimonial section (home, about,
 * contact) and the contact page's case-study carousel.
 *
 * A review with an empty quote is skipped, so the drafts below stay hidden until
 * their real words are filled in. The homepage block marked PLACEHOLDER below
 * holds stand-in quotes that must be replaced with the clients' real words.
 */

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  /** Short brand name, used on the contact page's case-study tabs. */
  brand: string;
  image: string;
  /** Website hero preview image shown in the contact page showcase frame. */
  previewImage?: string;
  website?: string;
  /** Brand colour used for the card's glow and accents. */
  accent?: string;
  /** Enlarges a logo whose image file has a lot of empty space around it. */
  logoZoom?: number;
}

const LOGO_DIR = "/LOGO%20DESIGNNCODE/";
const logo = (file: string) => LOGO_DIR + encodeURIComponent(file);

const ALL_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They turned decades of industrial machinery expertise into a sharp, modern digital flagship.",
    author: "Mehul Chawla",
    role: "Founder, Xcel Stiro",
    brand: "Xcel Stiro",
    image: "/Xcel%20logo%20image%202.webp",
    previewImage: "/contact%20us%20reviews/xcel.webp",
    website: "https://www.xcelstiro.com",
    accent: "#E0532B",
  },
  {
    quote:
      "DesignnCode built our legal practice a digital presence rooted in clarity, trust, and speed.",
    author: "Adv. Anuj Anand Malik",
    role: "Founder, AMA Legal Solutions",
    brand: "AMA Legal",
    image: logo("WhatsApp_Image_2025-09-30_at_10.44.53_c9d9cf5d-removebg-preview 1.png"),
    previewImage: "/contact%20us%20reviews/ama%201.webp",
    logoZoom: 2.2,
    website: "https://www.amalegalsolutions.com",
    accent: "#C9A24A",
  },
  {
    quote:
      "They captured the warmth and vibrancy of our dining rooms in every single scroll.",
    author: "Dilpreen Kaur",
    role: "Founder, Delhi House Cafe",
    brand: "Delhi House",
    image: logo("image_url__2Ftrans-removebg-preview 1.png"),
    previewImage: "/contact%20us%20reviews/delhihousecafe.webp",
    website: "https://www.delhihousecafe.com",
    accent: "#D9472F",
  },
  // The next two are from the reviews on designncode.com/ContactUs (headline quotes, verbatim).
  {
    quote: "Our Shopify store conversion rate increased significantly.",
    author: "Aditi Sharma",
    role: "Founder, Anyadha",
    brand: "Anyadha",
    image: logo("Anyadha-removebg-preview 1.png"),
    previewImage: "/anyadha.webp",
    logoZoom: 1.35,
    accent: "#C9A24A",
  },
  {
    quote: "Sharp design and clean code without overcomplicating it.",
    author: "Rohan Mehta",
    role: "Co-Founder, Foire",
    brand: "Foire",
    image: logo("foire_logo_1_-01-removebg-preview 1.png"),
    previewImage: "/foire.webp",
    accent: "#141619",
  },

  // ---- Homepage brands with PLACEHOLDER reviews. ----
  // TODO: swap each quote for the client's real words, set `author` to the
  // founder's name and `image` to the logo, e.g. image: logo("fat-cookie.png")
  // (file goes in public/LOGO DESIGNNCODE/). Until a logo is set the card shows
  // the brand's initial; until an author is set it shows only the brand name.
  // These stay on the homepage only: other pages list just complete reviews.
  {
    quote:
      "They baked our brand into a site that feels as indulgent as our cookies, and the orders followed.",
    author: "",
    role: "Founder, The Fat Cookie Co.",
    brand: "Fat Cookie",
    image: "/fatcookie.webp",
    accent: "#8B4A2B",
  },
  {
    quote:
      "Bold, fast and unmistakably us. Our new website finally matches the energy of the brand.",
    author: "Dipani",
    role: "Founder, Slay",
    brand: "Slay",
    image: "/slay.svg",
    accent: "#263BBF",
  },
  {
    quote:
      "They made our agri business look modern and trustworthy, and enquiries from new buyers went up.",
    author: "Nikita Joshi",
    role: "Founder, Divine Agro",
    brand: "Divine Agro",
    image: "/divineagro.jpg",
    accent: "#3F7D3A",
  },

  // ---- Drafts: fill in the client's real quote, name and role to publish. ----
  {
    quote: "",
    author: "",
    role: "Kamal Motors",
    brand: "Kamal Motors",
    image: logo("KM-gradient-logo-300x300-1__2_-removebg-preview 1.webp"),
    accent: "#2A6FC9",
  },
  {
    quote: "",
    author: "",
    role: "Bloom Cafe & Cakery",
    brand: "Bloom",
    image: logo("Logo_Primary_Logo 1.png"),
    accent: "#7A3F8E",
  },
  {
    quote: "",
    author: "",
    role: "House of Kaa Parfums",
    brand: "Kaa Parfums",
    image: logo("Asset_1_2x_1-removebg-preview 1.png"),
    accent: "#B08A5A",
  },
  {
    quote: "",
    author: "",
    role: "Adorno Casa",
    brand: "Adorno Casa",
    image: logo("Group_7-removebg-preview 1.png"),
    accent: "#C0622B",
  },
  {
    quote: "",
    author: "",
    role: "CredSettle",
    brand: "CredSettle",
    image: logo("transparent-D0veniAb__1_-removebg-preview 1.png"),
    accent: "#1F7AE0",
  },
];

const isReady = (t: Testimonial) =>
  t.quote.trim() !== "" && t.author.trim() !== "" && t.image !== "";

/** Reviews ready to show: drafts without a real quote, author and logo are left out. */
export const TESTIMONIALS = ALL_TESTIMONIALS.filter(isReady);

// Brands on the homepage review cards, in this order. A brand shows up as soon
// as its entry above has a quote; the logo and founder name can follow later.
const HOME_BRANDS = [
  "Fat Cookie",
  "Xcel Stiro",
  "Slay",
  "Delhi House",
  "Divine Agro",
];

export const HOME_TESTIMONIALS = HOME_BRANDS.map((brand) =>
  ALL_TESTIMONIALS.find((t) => t.brand === brand),
).filter((t): t is Testimonial => t !== undefined && t.quote.trim() !== "");
