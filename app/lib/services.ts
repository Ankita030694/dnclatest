export interface ServicePoint {
  title: string;
  body: string;
}

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
}

export interface ServiceFaq {
  num: string;
  question: string;
  answer: string;
}

export interface ServiceTheme {
  /** Main block colour (banner background, CTA). */
  bg: string;
  /** Text colour that reads on `bg`. */
  fg: string;
  /** Highlight colour used for small accents on `bg`. */
  accent: string;
}

export interface ServiceDetail {
  num: string;
  slug: string;
  title: string;
  tagline: string;
  timeline: string;
  /** Kept for the services listing cards. The detail page draws its own visual. */
  image: string;
  theme: ServiceTheme;
  /** <title> for the detail page (kept under ~60 characters). */
  seoTitle: string;
  /** Meta description for the detail page (kept under ~160 characters). */
  metaDescription: string;
  keywords: string[];
  capabilities: string[];
  overview: string[];
  deliverablesTitle: string;
  deliverables: string[];
  benefitsTitle: string;
  benefits: ServicePoint[];
  process: ServicePoint[];
  sections: ServiceSection[];
  idealFor: string[];
  stack: string[];
  faqs: ServiceFaq[];
  closingNote: string;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    num: "01",
    slug: "shopify-store",
    title: "Shopify Store",
    tagline:
      "High-converting Shopify storefronts engineered to turn browsers into loyal buyers.",
    timeline: "2–4 WEEK BUILD",
    image: "/hero.webp",
    theme: { bg: "#263BBF", fg: "#FFFFFF", accent: "#FFD23F" },
    seoTitle: "Shopify Store Design & Development Agency | DesignnCode",
    metaDescription:
      "Custom Shopify store design and development that lifts conversion and AOV. Theme builds, app integrations, speed optimization and Shopify SEO by DesignnCode.",
    keywords: [
      "Shopify store development",
      "Shopify website design",
      "custom Shopify theme",
      "Shopify agency",
      "Shopify developer",
      "ecommerce website development",
      "Shopify SEO",
      "Shopify speed optimization",
      "Shopify store setup",
    ],
    capabilities: [
      "Custom Storefronts",
      "Theme Customization",
      "App Integrations",
      "Checkout Optimization",
      "Shopify SEO",
      "Speed Optimization",
    ],
    overview: [
      "Your Shopify store shouldn't look like every other template in your category. We design and build bespoke Shopify experiences that elevate your brand story while keeping product discovery and checkout effortless.",
      "From custom Liquid sections and mobile-first product pages to smart upsells and speed optimization, every detail is crafted to lift average order value and conversion rate. We treat your store as a sales system, not a brochure: every page has one job, and every element on it either builds trust or moves the shopper one step closer to paying.",
      "Whether you are launching your first D2C brand, migrating from WooCommerce or another platform, or rebuilding a store that has outgrown its theme, we plan the catalogue, navigation and content so your Shopify store is easy to shop, easy to manage and ready to scale with your next product drop.",
    ],
    deliverablesTitle: "What's included in our Shopify store development",
    deliverables: [
      "Custom Shopify theme design & responsive Liquid development",
      "Conversion-focused product, collection & cart drawer UX",
      "Online Store 2.0 sections and blocks your team can rearrange",
      "Essential app setup: subscriptions, reviews, bundles & payment flows",
      "Product, variant, collection and filter structure planning",
      "Shopify SEO setup: clean URLs, meta tags, structured data & redirects",
      "Speed optimization, image compression & Core Web Vitals tuning",
      "Analytics, Meta Pixel and Google tag setup with launch QA across devices",
    ],
    benefitsTitle: "Why brands build their Shopify store with us",
    benefits: [
      {
        title: "Designed to convert, not just to look good",
        body: "We study how your customers shop and design product pages, collection grids and cart drawers around the questions they ask before buying: size, delivery, returns and reviews.",
      },
      {
        title: "Fast on every phone",
        body: "Most Shopify traffic is mobile. We keep themes lean, load apps only where they are needed and compress media so pages feel instant on 4G as well as Wi-Fi.",
      },
      {
        title: "Built for your catalogue",
        body: "Variants, bundles, subscriptions, pre-orders or wholesale pricing: we structure products and metafields so your store handles your real business, not a demo catalogue.",
      },
      {
        title: "Easy for your team to run",
        body: "Every banner, collection and campaign section is editable in the Shopify theme editor, so launching a sale or a new drop never needs a developer.",
      },
      {
        title: "SEO from day one",
        body: "Clean URL handles, unique titles and descriptions, product schema and redirect maps protect the rankings you have and help new products get found on Google.",
      },
      {
        title: "No app bloat",
        body: "We pick a small set of reliable apps and build simple features natively in the theme, which keeps monthly costs down and page speed up.",
      },
    ],
    process: [
      {
        title: "Discovery & store audit",
        body: "We review your products, audience, competitors and current store data to find where shoppers drop off and what they need to see before they buy.",
      },
      {
        title: "Structure & UX wireframes",
        body: "We plan navigation, collections, filters and the key templates: home, collection, product, cart and landing pages, then map the purchase journey.",
      },
      {
        title: "Visual design",
        body: "Your brand comes to life across desktop and mobile designs, with clear product photography guidelines and reusable sections.",
      },
      {
        title: "Theme development & integrations",
        body: "We build the custom Liquid theme, connect payments, shipping, reviews, subscriptions and any other apps, and import or migrate your products.",
      },
      {
        title: "QA, launch & handover",
        body: "We test checkout, speed and SEO on real devices, set up tracking, go live without downtime and walk your team through running the store.",
      },
    ],
    sections: [
      {
        heading: "Custom Shopify store design that sells your brand",
        paragraphs: [
          "Shopify makes it easy to start selling, which is why so many stores end up looking the same. A free or off-the-shelf theme is a good starting point, but it is built for every brand at once. Your products, price point and customers are specific, and your store should be too. A custom Shopify store design gives you control over how your brand is presented, how products are discovered and how confident a shopper feels at the moment they decide to buy.",
          "Our Shopify designers start with the shopping journey. What does someone landing from an Instagram ad need to see in the first five seconds? What makes a returning customer reorder in two taps? Which details reduce returns? We answer those questions with layout, copy hierarchy and interaction design, then wrap them in a visual identity that feels unmistakably yours.",
        ],
      },
      {
        heading: "Shopify development that stays fast and flexible",
        paragraphs: [
          "Behind every store we design is clean, modular Shopify development. We build on Online Store 2.0 with JSON templates, sections and blocks, so your marketing team can reorder a homepage, add a testimonial strip or create a new landing page without touching code. Custom features such as size guides, bundle builders, free-shipping progress bars and product comparison are built directly in the theme where possible, which keeps your store faster and cheaper to run than stacking third-party apps.",
          "Speed is a ranking signal and a conversion lever. We lazy-load images, serve modern formats, defer non-critical scripts and audit every app for its impact on load time. The result is a Shopify store that scores well on Core Web Vitals and feels quick even on mid-range phones.",
        ],
      },
      {
        heading: "Shopify SEO and migration without losing traffic",
        paragraphs: [
          "If you are moving to Shopify from WooCommerce, Magento, Wix or a custom platform, protecting your search rankings matters as much as the new design. We map every old URL to its new home, set up 301 redirects, carry over meta titles and descriptions and add product, breadcrumb and organisation structured data. After launch we monitor Google Search Console for crawl errors so nothing slips through.",
          "For new stores we set the foundations right: logical collection hierarchy, keyword-informed product and collection copy, image alt text, an internal linking plan and a blog structure ready for content marketing. Good Shopify SEO compounds over time, and it starts with how the store is built.",
        ],
      },
    ],
    idealFor: [
      "D2C brands launching their first online store",
      "Growing stores that have outgrown a free theme",
      "Businesses migrating from WooCommerce, Wix or Magento",
      "Fashion, beauty, food and lifestyle brands with frequent drops",
      "Brands that need subscriptions, bundles or B2B pricing",
    ],
    stack: [
      "Shopify",
      "Liquid",
      "Online Store 2.0",
      "Shopify Payments",
      "Metafields",
      "Judge.me / Loox",
      "Klaviyo",
      "Google Analytics 4",
      "Meta Pixel",
    ],
    faqs: [
      {
        num: "01",
        question: "How long does it take to build a Shopify store?",
        answer:
          "Most custom Shopify stores take 2 to 4 weeks from kickoff to launch. A focused store with a small catalogue can go live in about two weeks, while larger catalogues, migrations or custom features such as bundle builders take closer to four.",
      },
      {
        num: "02",
        question: "Do you use a premium theme or build a custom Shopify theme?",
        answer:
          "Both are possible. For most brands we design and build a custom theme so the store matches your brand and loads fast. If budget or timeline is tight, we can customise a premium Online Store 2.0 theme and add custom sections where they make the biggest difference.",
      },
      {
        num: "03",
        question: "Can you migrate my existing store to Shopify?",
        answer:
          "Yes. We migrate products, variants, customers, order history where possible, blog posts and pages, then set up 301 redirects from your old URLs so you keep your SEO rankings and no customer lands on a broken link.",
      },
      {
        num: "04",
        question: "Will I be able to update the store myself?",
        answer:
          "Absolutely. Every section is editable in the Shopify theme editor. We hand over with a walkthrough session so your team can add products, change banners, run sales and build new landing pages on their own.",
      },
      {
        num: "05",
        question: "Do you help with Shopify SEO and speed?",
        answer:
          "Yes, both are part of every build. We set up clean URLs, meta tags, structured data, alt text and redirects, and we optimise images, scripts and apps so your store performs well on Core Web Vitals.",
      },
    ],
    closingNote:
      "Handed over with clean, modular theme sections so your team can update banners, drops, and collections without touching code.",
  },
  {
    num: "02",
    slug: "wordpress-websites",
    title: "WordPress Websites",
    tagline:
      "Fast, flexible WordPress sites built for effortless publishing and growth.",
    timeline: "2–4 WEEK BUILD",
    image: "/herobg.webp",
    theme: { bg: "#F2A7C8", fg: "#141619", accent: "#263BBF" },
    seoTitle: "WordPress Website Design & Development Company | DesignnCode",
    metaDescription:
      "Custom WordPress website design and development: fast, secure and SEO-ready sites with an easy CMS your team will love. Themes, Gutenberg blocks and more.",
    keywords: [
      "WordPress website development",
      "WordPress website design",
      "custom WordPress theme",
      "WordPress developer",
      "WordPress agency",
      "Gutenberg block development",
      "WordPress SEO",
      "WordPress speed optimization",
      "business website WordPress",
    ],
    capabilities: [
      "Custom Themes",
      "CMS Architecture",
      "Gutenberg Blocks",
      "SEO Foundations",
      "Speed & Security",
      "Content Migration",
    ],
    overview: [
      "WordPress powers a huge share of the web, but bloated templates slow sites down and make editing painful. We build clean, custom WordPress websites that feel snappy to visitors and intuitive for your content team.",
      "Whether you're launching a corporate flagship, service business site, or content-rich publication, we structure custom post types and reusable blocks tailored to your exact workflow. Your editors get a backend that makes sense, with only the options they need, and your visitors get a site that loads quickly and reads beautifully.",
      "We skip heavy page builders and dozens of plugins. Instead we build lightweight custom themes with native Gutenberg blocks, so your WordPress website stays fast, secure and easy to maintain for years, not just on launch day.",
    ],
    deliverablesTitle: "What's included in our WordPress website development",
    deliverables: [
      "Bespoke WordPress theme & reusable Gutenberg block architecture",
      "Clean CMS setup for blogs, case studies, services & landing pages",
      "Custom post types, taxonomies and fields mapped to your content",
      "On-page technical SEO, schema markup & XML sitemaps",
      "Caching, image optimization & Core Web Vitals tuning",
      "Security hardening, automatic backups & update plan",
      "Contact forms, CRM and email marketing integrations",
      "Content migration, redirects & responsive device testing",
    ],
    benefitsTitle: "Why choose us for your WordPress website",
    benefits: [
      {
        title: "No page-builder bloat",
        body: "Custom themes and native blocks mean less code on every page, faster load times and fewer things that break when plugins update.",
      },
      {
        title: "An editor your team enjoys",
        body: "We design the admin around your content. Editors pick from on-brand blocks and fill in clear fields, so every new page looks right without design skills.",
      },
      {
        title: "Ready to rank",
        body: "Semantic HTML, fast pages, schema markup and a clean URL structure give your content the technical foundation it needs to perform in search.",
      },
      {
        title: "Secure by default",
        body: "We harden logins, limit plugins to trusted essentials, set up backups and keep a simple update routine so your site stays protected.",
      },
      {
        title: "Built to grow",
        body: "Add new services, locations, team members or hundreds of blog posts without redesigning. The structure scales with your business.",
      },
      {
        title: "You own everything",
        body: "Your theme, content and hosting stay yours. No proprietary lock-in, no licence surprises, and any WordPress developer can work on it later.",
      },
    ],
    process: [
      {
        title: "Content & goals discovery",
        body: "We learn what your site needs to achieve, audit existing content and plan the sitemap, page types and the information each one must carry.",
      },
      {
        title: "Wireframes & CMS planning",
        body: "We wireframe key templates and design the content model: post types, fields and blocks, so editing is simple before a pixel is styled.",
      },
      {
        title: "Visual design",
        body: "We design a responsive, on-brand look for every template and the block library your team will build pages with.",
      },
      {
        title: "WordPress development",
        body: "We build the custom theme and blocks, configure SEO, caching and security, connect forms and integrations, and migrate your content.",
      },
      {
        title: "Testing, launch & training",
        body: "We test across browsers and devices, set up redirects and analytics, launch, then train your team to publish with confidence.",
      },
    ],
    sections: [
      {
        heading: "Custom WordPress website design for growing businesses",
        paragraphs: [
          "A WordPress website is often the first impression a potential customer has of your business. It needs to explain what you do in seconds, prove you are credible and make it easy to get in touch. Generic themes try to do everything for everyone, and the result is usually slow pages full of features you never use. A custom WordPress website design starts from your goals and your audience, and includes only what helps them.",
          "We design every template around clear messaging, strong visual hierarchy and obvious calls to action. Service pages, case studies, team profiles, blog articles and landing pages each get a purpose-built layout, all sharing one consistent design system so your brand feels polished on every screen.",
        ],
      },
      {
        heading: "WordPress development with clean, maintainable code",
        paragraphs: [
          "Our WordPress developers build lightweight custom themes using modern PHP, native Gutenberg blocks and Advanced Custom Fields where structured content is needed. Instead of relying on heavy builders such as Elementor or Divi, we create a curated set of blocks designed for your brand. Editors drag in a hero, a feature grid or a testimonial and it looks right every time.",
          "Clean code pays off in performance and security. Fewer plugins mean fewer vulnerabilities and fewer update conflicts. Proper caching, image optimization and asset loading keep your pages fast, which helps both visitor experience and search rankings.",
        ],
      },
      {
        heading: "WordPress SEO, speed and long-term support",
        paragraphs: [
          "WordPress is one of the best platforms for content-led SEO, but only when the technical basics are right. We configure SEO plugins properly, generate XML sitemaps, add schema markup for your organisation, articles and FAQs, set canonical URLs and make sure headings follow a logical structure. If you are redesigning an existing site, we map old URLs to new ones so your hard-earned rankings carry over.",
          "After launch, your website keeps working for you. We can stay on for updates, backups, uptime monitoring and new feature development, or hand everything over to your in-house team with documentation and training. Either way, your WordPress site remains fast, secure and ready for the next stage of growth.",
        ],
      },
    ],
    idealFor: [
      "Service businesses that need leads from their website",
      "Companies with blogs, news or resources to publish often",
      "Teams replacing a slow page-builder site",
      "Corporate and multi-location business websites",
      "Agencies, consultants and professional practices",
    ],
    stack: [
      "WordPress",
      "Gutenberg Blocks",
      "Advanced Custom Fields",
      "PHP",
      "Yoast / Rank Math",
      "WP Rocket",
      "Cloudflare",
      "Gravity Forms",
      "Google Analytics 4",
    ],
    faqs: [
      {
        num: "01",
        question: "Do you use Elementor or other page builders?",
        answer:
          "We prefer custom themes with native Gutenberg blocks because they are faster, more secure and easier to maintain. If your team is already trained on a builder, we can discuss options, but for most businesses a custom block library is the better long-term choice.",
      },
      {
        num: "02",
        question: "How long does a WordPress website take to build?",
        answer:
          "A typical business website takes 2 to 4 weeks. Larger sites with many templates, complex integrations or big content migrations can take longer, and we agree the timeline upfront.",
      },
      {
        num: "03",
        question: "Can you redesign my existing WordPress site without losing SEO?",
        answer:
          "Yes. We audit your current pages and rankings, keep or improve URLs that perform, set up 301 redirects for anything that changes and carry over metadata so your search visibility is protected.",
      },
      {
        num: "04",
        question: "Will my team be able to edit the website?",
        answer:
          "Yes. We design the admin around your content and provide a training session, so your team can add pages, publish blog posts and update text and images without help.",
      },
      {
        num: "05",
        question: "Do you offer hosting and maintenance?",
        answer:
          "We can recommend and set up reliable managed WordPress hosting, and we offer ongoing care for updates, backups, security monitoring and small improvements.",
      },
    ],
    closingNote:
      "You get full admin control with a clutter-free backend your marketing team can manage in minutes.",
  },
  {
    num: "03",
    slug: "custom-code-website",
    title: "Custom Code Website",
    tagline:
      "Bespoke Next.js, motion, and 3D websites built from scratch with zero limits.",
    timeline: "3–6 WEEK BUILD",
    image: "/pexels-marek-piwnicki-3907296-13327776.webp",
    theme: { bg: "#D8E66B", fg: "#143728", accent: "#CF3F18" },
    seoTitle: "Custom Website Development with Next.js & React | DesignnCode",
    metaDescription:
      "Custom-coded websites built with Next.js, React and TypeScript. Motion, interactive 3D and near-perfect Core Web Vitals for brands that want to stand out.",
    keywords: [
      "custom website development",
      "Next.js development agency",
      "React website development",
      "custom coded website",
      "headless CMS website",
      "interactive 3D website",
      "web animation agency",
      "high performance website",
      "TypeScript web development",
    ],
    capabilities: [
      "Next.js & React",
      "TypeScript",
      "Scroll Choreography",
      "Interactive 3D",
      "Headless CMS",
      "60fps Performance",
    ],
    overview: [
      "When templates can't express your ambition, custom code removes every ceiling. We engineer bespoke digital flagships using Next.js, TypeScript, Tailwind CSS, and WebGL/motion choreography.",
      "Every scroll transition, micro-interaction, and responsive layout is purpose-built around your story, delivering instant page loads, crisp typography, and unforgettable craft. Nothing is borrowed from a theme, so nothing holds you back: if you can imagine it, we can design it, build it and make it fast.",
      "Custom code is also the most future-proof option. Your site is built on modern, widely used open-source technology, deployed to a global edge network and connected to whichever CMS, commerce engine or API your business relies on.",
    ],
    deliverablesTitle: "What's included in our custom website development",
    deliverables: [
      "Custom Next.js & TypeScript frontend architecture",
      "GPU-composited scroll animations & interactive 3D elements",
      "Pixel-perfect responsive build from your approved designs",
      "Optional headless CMS so your team can edit content",
      "Custom API, form, CRM and third-party integrations",
      "Core Web Vitals tuning, image and font optimization",
      "SEO metadata, structured data, sitemaps & Open Graph images",
      "Production deployment, analytics and handover documentation",
    ],
    benefitsTitle: "Why go custom with Next.js",
    benefits: [
      {
        title: "Unmatched performance",
        body: "Server rendering, static generation and edge delivery mean pages load almost instantly, which keeps visitors engaged and helps search rankings.",
      },
      {
        title: "Experiences people remember",
        body: "Scroll-driven storytelling, smooth transitions and interactive 3D turn a website into a moment people talk about and share.",
      },
      {
        title: "No template limits",
        body: "Layouts, interactions and features are built for your brand and your users, never squeezed into what a theme happens to support.",
      },
      {
        title: "Technical SEO built in",
        body: "Clean semantic markup, per-page metadata, structured data and fast rendering give search engines exactly what they need.",
      },
      {
        title: "Secure and scalable",
        body: "No public admin panel or plugin vulnerabilities. Your site scales from a launch-day spike to millions of visits without re-platforming.",
      },
      {
        title: "100% ownership",
        body: "You receive the full, well-documented source code. Any React developer can pick it up, and you are never tied to a proprietary builder.",
      },
    ],
    process: [
      {
        title: "Technical discovery",
        body: "We define goals, content, integrations and performance targets, then choose the right rendering strategy, CMS and hosting for your project.",
      },
      {
        title: "Design & motion direction",
        body: "We design key screens and prototype the signature interactions so you can feel the motion and pacing before development begins.",
      },
      {
        title: "Component engineering",
        body: "We build a typed, reusable component library and assemble pages with responsive layouts, animation and accessibility in mind.",
      },
      {
        title: "Integrations & content",
        body: "We connect the headless CMS, forms, analytics and any APIs, then load real content and test every edge case.",
      },
      {
        title: "Performance, QA & launch",
        body: "We profile and tune for Core Web Vitals, test across devices and browsers, deploy to production and hand over clear documentation.",
      },
    ],
    sections: [
      {
        heading: "Custom website development for brands that want to stand out",
        paragraphs: [
          "Website builders and themes are great for getting online quickly, but they all share the same building blocks, and visitors can tell. If your brand depends on making a strong first impression, a custom-coded website gives you complete creative freedom. Every layout, transition and interaction is designed for your story and engineered from scratch.",
          "We build with Next.js and React, the same technology used by many of the world's leading product companies. That gives you a modern, maintainable codebase with a large talent pool, long-term community support and a clear path to add features such as user accounts, dashboards or ecommerce later.",
        ],
      },
      {
        heading: "Motion, scroll storytelling and interactive 3D",
        paragraphs: [
          "Motion is how a website feels. We choreograph scroll-triggered animations, page transitions and micro-interactions with GSAP and Motion, and we bring products to life with real-time 3D using Three.js and React Three Fiber. Every effect is GPU-accelerated and tested on mid-range devices so it runs smoothly, and we respect reduced-motion settings so the site stays comfortable and accessible for everyone.",
          "Good motion is never decoration for its own sake. We use it to guide attention, explain a product, reveal information at the right pace and make interactions feel responsive. The result is a site that is both memorable and easy to use.",
        ],
      },
      {
        heading: "Fast, SEO-friendly and easy to manage",
        paragraphs: [
          "A custom site should not be harder to run. We pair Next.js with a headless CMS such as Sanity, Contentful or Strapi, or a lightweight custom admin, so your team can edit pages, publish articles and manage media through a friendly interface. Content updates go live in seconds without a redeploy.",
          "Performance and search visibility are engineered in from the start. Server-side rendering and static generation deliver fully formed HTML to search engines, images and fonts are optimised automatically, and every page gets unique metadata, Open Graph images and structured data. We target green Core Web Vitals scores because fast sites rank better and convert better.",
        ],
      },
    ],
    idealFor: [
      "Brands that want a flagship, award-worthy website",
      "Startups and SaaS companies with ambitious launches",
      "Products that need interactive 3D or rich animation",
      "Businesses outgrowing WordPress, Wix or Webflow",
      "Teams that need custom integrations or web app features",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Motion",
      "Three.js / R3F",
      "Sanity / Contentful",
      "Vercel",
    ],
    faqs: [
      {
        num: "01",
        question: "Why choose a custom Next.js website over WordPress or Webflow?",
        answer:
          "Custom Next.js sites give you complete design freedom, faster performance, stronger security and full ownership of the code. They are ideal when your website is central to your brand, needs advanced interactions or will grow into a product. For simpler marketing sites, WordPress can be a great fit too, and we will tell you honestly which suits you.",
      },
      {
        num: "02",
        question: "Can I edit the content myself on a custom-coded website?",
        answer:
          "Yes. We connect a headless CMS so your team can edit text, images, blog posts and pages through an easy interface, without touching code.",
      },
      {
        num: "03",
        question: "Will animations and 3D slow my website down?",
        answer:
          "Not when they are engineered properly. We use GPU-accelerated animation, lazy-load 3D scenes, compress models and test on real devices so the site stays fast. We also honour reduced-motion settings.",
      },
      {
        num: "04",
        question: "Are custom-coded websites good for SEO?",
        answer:
          "Very. Next.js renders complete HTML on the server, which search engines read easily, and its performance helps Core Web Vitals. We add metadata, structured data, sitemaps and clean URLs to every project.",
      },
      {
        num: "05",
        question: "Do I own the source code?",
        answer:
          "Yes, 100%. You receive the full repository and documentation once the project is complete, with no licence fees or lock-in.",
      },
    ],
    closingNote:
      "Delivered with clean, well-structured source code and 100% ownership.",
  },
  {
    num: "04",
    slug: "ui-ux",
    title: "UI/UX",
    tagline: "Interfaces that feel effortless, obvious, and deeply human.",
    timeline: "2–3 WEEK SPRINT",
    image: "/hero.webp",
    theme: { bg: "#CF3F18", fg: "#FFFFFF", accent: "#FFD23F" },
    seoTitle: "UI/UX Design Agency for Websites & Apps | DesignnCode",
    metaDescription:
      "UI/UX design for websites, web apps and mobile apps: user research, user flows, wireframes, Figma prototypes and design systems that make products easy to use.",
    keywords: [
      "UI UX design agency",
      "UI/UX design services",
      "website UX design",
      "app UI design",
      "Figma prototyping",
      "design system",
      "user experience design",
      "wireframing services",
      "SaaS UX design",
    ],
    capabilities: [
      "User Research",
      "User Flows",
      "Wireframing & Prototyping",
      "Interface Design",
      "Design Systems",
      "Usability Testing",
    ],
    overview: [
      "Great UI/UX removes friction before a user ever notices it. We map user journeys with surgical clarity so every click, scroll, and form interaction feels natural and unhurried.",
      "Our UI/UX engagements pair interactive Figma prototypes with scalable component libraries, ensuring your website or web app looks cohesive and stays accessible across every screen size. You see and click through the experience long before it is built, which saves time, money and rework.",
      "We design for real people and real constraints. That means understanding your users' goals, testing assumptions early and working closely with engineers so what ships matches what was designed, down to the hover states and empty screens.",
    ],
    deliverablesTitle: "What's included in our UI/UX design",
    deliverables: [
      "UX audit of your current product or website",
      "User research synthesis, personas & jobs to be done",
      "Information architecture & conversion-focused user flows",
      "Low-fidelity wireframes for every key screen",
      "Interactive Figma prototypes for web & mobile",
      "Accessible, responsive UI screens across breakpoints",
      "Tokenized design system with reusable components",
      "Developer handoff with specs, states & annotations",
    ],
    benefitsTitle: "What good UI/UX does for your business",
    benefits: [
      {
        title: "Higher conversion",
        body: "Clear flows and fewer steps mean more sign-ups, more purchases and more enquiries from the same traffic.",
      },
      {
        title: "Fewer support requests",
        body: "When interfaces explain themselves, users stop getting stuck, and your team spends less time answering the same questions.",
      },
      {
        title: "Faster development",
        body: "A tested prototype and a component library remove guesswork, so engineers build once instead of rebuilding after feedback.",
      },
      {
        title: "Consistency at scale",
        body: "A tokenized design system keeps colour, type, spacing and components aligned as your product and team grow.",
      },
      {
        title: "Accessible to everyone",
        body: "We design to WCAG guidelines for contrast, focus, sizing and keyboard use, so more people can use your product comfortably.",
      },
      {
        title: "Decisions backed by evidence",
        body: "Research and usability testing replace opinions with insight, so you invest in the changes that actually matter to users.",
      },
    ],
    process: [
      {
        title: "Research & audit",
        body: "We review analytics, talk to users or stakeholders and audit the current experience to find friction and opportunities.",
      },
      {
        title: "Flows & architecture",
        body: "We map user journeys and organise content and features so every task has a clear, short path.",
      },
      {
        title: "Wireframes",
        body: "We sketch layouts in low fidelity to agree on structure and priorities quickly before visual design begins.",
      },
      {
        title: "UI design & prototype",
        body: "We craft high-fidelity screens and link them into a clickable prototype you can test with real users.",
      },
      {
        title: "Design system & handoff",
        body: "We document components, tokens and states in Figma and support engineers through build so nothing gets lost.",
      },
    ],
    sections: [
      {
        heading: "UI/UX design services that make products feel effortless",
        paragraphs: [
          "Users decide within seconds whether a website or app is worth their time. If they cannot find what they need, understand what to do next or trust what they see, they leave. UI/UX design is how we remove those doubts. User experience (UX) shapes the structure, flow and logic of a product, while user interface (UI) design shapes how it looks and feels. Done together, they create products that feel obvious to use.",
          "Our UI/UX design agency works on marketing websites, SaaS platforms, dashboards, booking flows, ecommerce journeys and mobile apps. Whatever the product, we start with the user's goal and design the shortest, clearest path to it.",
        ],
      },
      {
        heading: "From user research to interactive Figma prototypes",
        paragraphs: [
          "Every project begins with understanding. We look at analytics, heatmaps and support tickets, interview users where possible and audit the existing interface against usability heuristics. That research turns into personas, user flows and an information architecture that organises your content the way users think about it.",
          "Next come wireframes, then high-fidelity UI design in Figma. We link screens into interactive prototypes so you and your users can click through real journeys before any code is written. Testing at this stage is fast and inexpensive, and it often reveals the small changes that make the biggest difference to conversion.",
        ],
      },
      {
        heading: "Design systems that scale with your product",
        paragraphs: [
          "A one-off set of screens is not enough for a growing product. We build tokenized design systems in Figma: colour, typography, spacing, elevation and a library of components with every state documented, from default and hover to error, loading and empty. Developers can map these directly to code, which keeps the product consistent as new features ship.",
          "Because our team also builds websites and apps, we design with engineering constraints in mind. Handoff includes annotated specs, responsive behaviour and interaction notes, and we stay available during development to answer questions and review the build.",
        ],
      },
    ],
    idealFor: [
      "SaaS and web apps with complex workflows",
      "Startups preparing an MVP or a product launch",
      "Websites with high traffic but low conversion",
      "Mobile apps that need a clearer, friendlier interface",
      "Teams that need a design system to scale",
    ],
    stack: [
      "Figma",
      "FigJam",
      "Design Tokens",
      "Auto Layout",
      "Maze",
      "Hotjar",
      "Google Analytics 4",
      "WCAG 2.2",
      "Storybook",
    ],
    faqs: [
      {
        num: "01",
        question: "What is the difference between UI and UX design?",
        answer:
          "UX design focuses on how a product works: the structure, user flows and how easily people complete tasks. UI design focuses on how it looks and feels: layout, typography, colour and interactive elements. We deliver both together so the product is easy to use and beautiful.",
      },
      {
        num: "02",
        question: "How long does a UI/UX design project take?",
        answer:
          "A focused UI/UX sprint usually takes 2 to 3 weeks. Larger products with many flows, research phases or a full design system may run longer, and we can also work in ongoing monthly sprints.",
      },
      {
        num: "03",
        question: "Do you design mobile apps as well as websites?",
        answer:
          "Yes. We design responsive websites, web apps, dashboards and native iOS and Android app interfaces, following each platform's guidelines.",
      },
      {
        num: "04",
        question: "What will I receive at the end of the project?",
        answer:
          "You receive organised Figma files with all screens, an interactive prototype, the design system and component library, and developer handoff documentation. You own all of it.",
      },
      {
        num: "05",
        question: "Can you also build what you design?",
        answer:
          "Yes. Our development team can build the designs in Next.js, WordPress or Shopify, or we can hand over to your in-house developers and support them during the build.",
      },
    ],
    closingNote:
      "Designed alongside real engineering constraints so nothing gets lost between Figma and production.",
  },
  {
    num: "05",
    slug: "branding",
    title: "Branding",
    tagline: "Identities built to stick in memory from the first second.",
    timeline: "2–4 WEEK SPRINT",
    image: "/herobg.webp",
    theme: { bg: "#143728", fg: "#FFFFFF", accent: "#D8E66B" },
    seoTitle: "Branding Agency: Logo Design & Brand Identity | DesignnCode",
    metaDescription:
      "Brand strategy, logo design and complete visual identity systems. We build memorable brands with clear guidelines, typography, colour and launch-ready templates.",
    keywords: [
      "branding agency",
      "brand identity design",
      "logo design services",
      "brand strategy",
      "visual identity",
      "brand guidelines",
      "rebranding services",
      "startup branding",
      "brand design studio",
    ],
    capabilities: [
      "Brand Strategy",
      "Visual Identity",
      "Logo Systems",
      "Typography & Colour",
      "Brand Guidelines",
      "Art Direction",
    ],
    overview: [
      "A great brand doesn't need to shout. It makes people recognize you instantly even before they read a single headline. We craft cohesive visual worlds where typography, color, motion language, and voice all pull in the same direction.",
      "From foundational positioning and logo marks to full art direction guidelines, we equip your team with a flexible identity system that scales effortlessly across web, product, and campaigns. Every decision is rooted in strategy, so your brand looks good and also means something to the people you want to reach.",
      "Whether you are a new business finding its voice or an established company ready for a rebrand, we build identities that are distinctive, practical to use and designed to grow with you.",
    ],
    deliverablesTitle: "What's included in our branding service",
    deliverables: [
      "Brand discovery workshop & competitor landscape review",
      "Brand positioning, tone of voice & narrative pillars",
      "Primary & responsive logo marks with clear usage rules",
      "Custom typography pairing & eye-comfortable color architecture",
      "Iconography, patterns and graphic elements",
      "Art direction moodboards for photography & imagery",
      "Social media, presentation & launch templates",
      "Brand guidelines document with all source files",
    ],
    benefitsTitle: "Why invest in a strong brand identity",
    benefits: [
      {
        title: "Instant recognition",
        body: "A consistent identity makes your business recognisable across every touchpoint, from a social post to a packaging label.",
      },
      {
        title: "Trust before the first sale",
        body: "A professional, coherent brand signals quality and reliability, which makes people more comfortable choosing you.",
      },
      {
        title: "Stand apart from competitors",
        body: "We study your category so your brand avoids the clichés everyone else uses and owns a look and voice of its own.",
      },
      {
        title: "Premium pricing power",
        body: "Well-crafted brands are perceived as more valuable, which helps you compete on value instead of price.",
      },
      {
        title: "Faster, consistent marketing",
        body: "Templates and clear guidelines let your team and partners create on-brand content quickly without starting from scratch.",
      },
      {
        title: "A system that scales",
        body: "Responsive logos, flexible colour palettes and modular graphics work across web, product, print and motion as you grow.",
      },
    ],
    process: [
      {
        title: "Discovery workshop",
        body: "We dig into your business, audience, competitors and ambitions to understand what your brand needs to stand for.",
      },
      {
        title: "Strategy & positioning",
        body: "We define your positioning, personality, tone of voice and the key messages that set you apart.",
      },
      {
        title: "Identity concepts",
        body: "We present distinct creative routes covering logo, typography, colour and imagery, each grounded in the strategy.",
      },
      {
        title: "Refinement & system design",
        body: "We refine the chosen route and expand it into a full identity system: logo variations, palette, type scale and graphic elements.",
      },
      {
        title: "Guidelines & rollout",
        body: "We deliver brand guidelines, templates and all source files, and help apply the identity to your website and launch materials.",
      },
    ],
    sections: [
      {
        heading: "Brand identity design that people remember",
        paragraphs: [
          "Your brand is more than a logo. It is the sum of every impression someone has of your business: the colours they see, the words they read, the way your website moves and how your packaging feels in their hands. Brand identity design brings all of those pieces together into one clear, consistent system, so every touchpoint reinforces the same idea.",
          "As a branding agency, we combine strategy and craft. We begin by understanding what makes your business different and who you need to win over, then express that through a visual identity that is distinctive, flexible and easy to apply. The goal is simple: when people see your brand, they know it is you, even before they read your name.",
        ],
      },
      {
        heading: "Logo design and visual identity systems",
        paragraphs: [
          "A modern logo has to work everywhere: as a large website header, a tiny favicon, an app icon, an embroidered patch and an animated intro. We design responsive logo systems with a primary mark, secondary lockups and a compact symbol, all tested at every size and on light and dark backgrounds.",
          "Around the logo we build the rest of the identity. A carefully paired set of typefaces sets the tone of every headline and paragraph. A colour palette with accessible contrast ratios works on screen and in print. Patterns, icons and graphic devices give designers a toolkit to create varied content that still feels unmistakably yours.",
        ],
      },
      {
        heading: "Brand strategy, guidelines and rebranding",
        paragraphs: [
          "Strong visuals need a strong foundation. Our brand strategy work defines your positioning, audience, personality and tone of voice, plus the messaging pillars your team can use in ads, social posts and sales conversations. This makes your brand consistent in what it says as well as how it looks.",
          "Everything is documented in practical brand guidelines with clear do's and don'ts, real examples and ready-to-use templates. If you are rebranding, we plan the rollout across your website, social profiles, signage and collateral so the transition feels confident rather than confusing. And because we also design and build websites, your new identity can come to life online the moment it launches.",
        ],
      },
    ],
    idealFor: [
      "Startups launching a new business or product",
      "Established companies ready for a rebrand",
      "D2C and consumer brands entering a crowded market",
      "Founders who need a brand before building a website",
      "Businesses with inconsistent visuals across channels",
    ],
    stack: [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "After Effects",
      "Variable Fonts",
      "SVG Logo Systems",
      "Brand Guidelines",
      "Canva Templates",
    ],
    faqs: [
      {
        num: "01",
        question: "What is included in a branding package?",
        answer:
          "Our branding projects include discovery, brand strategy and positioning, logo design with variations, typography, colour palette, graphic elements, art direction, templates and a brand guidelines document, along with every source file.",
      },
      {
        num: "02",
        question: "How long does it take to create a brand identity?",
        answer:
          "A full brand identity usually takes 2 to 4 weeks, depending on the scope of strategy work, the number of applications and how quickly feedback rounds move.",
      },
      {
        num: "03",
        question: "How many logo concepts will I see?",
        answer:
          "We typically present two to three distinct creative routes, each grounded in the strategy. You choose a direction and we refine it together until it is right.",
      },
      {
        num: "04",
        question: "Can you rebrand an existing business?",
        answer:
          "Yes. We can evolve your current identity or create a completely new one, and we plan the rollout so customers recognise and trust the change.",
      },
      {
        num: "05",
        question: "Will I own the logo and brand files?",
        answer:
          "Yes. Once the project is complete you own all rights and receive every file in vector, print and web formats, plus editable Figma and Adobe sources.",
      },
    ],
    closingNote:
      "Every asset is delivered cleanly in Figma and vector formats so your team can ship on day one without guesswork.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
