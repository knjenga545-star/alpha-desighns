export const CONTACT = {
  email: "knjenga545@gmail.com",
  phoneDisplay: "0739813474",
  phoneTel: "+254739813474",
  whatsapp: "254739813474",
};

export type Service = {
  id: string;
  num: string;
  title: string;
  blurb: string;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    id: "custom-web",
    num: "01",
    title: "Custom Website Design",
    blurb:
      "Business, school, church, personal and portfolio sites designed around your own content — never a stretched template.",
    points: [
      "Business, school & personal builds",
      "Mobile-first, loads fast on 3G",
      "Contact forms, maps & WhatsApp buttons",
      "Two rounds of revisions before launch",
    ],
  },
  {
    id: "seo",
    num: "02",
    title: "Search Engine Optimisation (SEO)",
    blurb:
      "Get found when someone searches your name, your trade or your town. Technical SEO, local listings and content that ranks.",
    points: [
      "Keyword & competitor research",
      "Google Business Profile setup",
      "Metadata, sitemap & schema markup",
      "Monthly ranking report by email",
    ],
  },
  {
    id: "any-type",
    num: "03",
    title: "Any Website Type Creation",
    blurb:
      "Landing pages, directories, booking systems, school portals, news sites, portals — if it lives on the web, we build it.",
    points: [
      "Landing pages & campaign microsites",
      "School / institution portals",
      "Booking, enquiry & notice boards",
      "Blog & content management",
    ],
  },
  {
    id: "branding",
    num: "04",
    title: "Institution Branding & Advertising",
    blurb:
      "Logos, colour systems, letterheads, banners and admission campaigns for schools, colleges, churches and organisations.",
    points: [
      "Logo & full identity system",
      "Posters, banners & roll-up stands",
      "Admission & recruitment campaigns",
      "Signage and uniform artwork",
    ],
  },
  {
    id: "ecommerce",
    num: "05",
    title: "E-commerce Solutions",
    blurb:
      "Sell online with M-Pesa, card or bank checkout, real stock control and an admin panel you can actually run yourself.",
    points: [
      "M-Pesa Daraja & card checkout",
      "Product, stock & order management",
      "Delivery and pickup logic",
      "Abandoned-cart email reminders",
    ],
  },
  {
    id: "hosting",
    num: "06",
    title: "Premium Hosting & Domain",
    blurb:
      "Fast SSD hosting, free SSL, daily backups and a domain in your institution's name — set up and managed for you.",
    points: [
      ".co.ke, .com, .org & more",
      "Free SSL certificate, always on",
      "Daily backups, 99.9% uptime",
      "We handle renewals for you",
    ],
  },
  {
    id: "social",
    num: "07",
    title: "Social Media Marketing",
    blurb:
      "Consistent posting, paid campaigns and content that turns followers into enquiries across Facebook, Instagram, TikTok and X.",
    points: [
      "Monthly content calendar",
      "Meta & TikTok ad campaigns",
      "Creative design and copywriting",
      "Engagement & inbox management",
    ],
  },
  {
    id: "free-domain",
    num: "08",
    title: "Free Domain + 1 Year Hosting",
    blurb:
      "Every full website package ships with a free domain name and a full year of hosting already paid for. No hidden start-up cost.",
    points: [
      "Free domain registration (year 1)",
      "12 months hosting included",
      "SSL, email & backups included",
      "Renewal quoted plainly after year one",
    ],
  },
];

export type Step = {
  key: string;
  num: string;
  title: string;
  body: string;
};

export const PROCESS: Step[] = [
  {
    key: "design",
    num: "01",
    title: "Design",
    body: "We map your pages, write the copy skeleton and design screens in your brand colours. You approve a full mockup before a single line of code is written.",
  },
  {
    key: "promote",
    num: "02",
    title: "Promote",
    body: "SEO foundations, Google Business Profile, fast hosting and analytics go in at build time — so the site is findable on day one, not retro-fitted later.",
  },
  {
    key: "advertise",
    num: "03",
    title: "Advertise",
    body: "Institution advertising that reaches the right households: admission campaigns, social ads, posters and banners, all carrying one consistent identity.",
  },
  {
    key: "grow",
    num: "04",
    title: "Grow",
    body: "Monthly reports by email, A/B tested pages, new content and campaign refreshes. We keep measuring enquiries, not just hits.",
  },
];

export const STATS = [
  { value: "8", label: "Core services" },
  { value: "12", label: "Months hosting free" },
  { value: "24h", label: "Typical reply time" },
  { value: "100%", label: "Mobile responsive" },
];
