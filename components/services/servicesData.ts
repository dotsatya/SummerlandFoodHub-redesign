export interface ServiceItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  summary: string;
  bulletHeading?: string;
  bullets?: readonly string[];
  details?: readonly string[];
  badge?: string;
  contactEmail?: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
}

export const SERVICES_DATA: readonly ServiceItem[] = [
  {
    id: "the-market",
    number: "01",
    eyebrow: "Retail & Gathering",
    title: "The Market",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/retail_large.webp",
    imageAlt:
      "Inside The Market at Summerland Food Hub showcasing fresh Okanagan produce and artisan shelves",
    summary:
      "A place to gather, sip, eat, connect and relax just off Highway 97 in Summerland. Featuring CrowsNest Bakery, Narrative Wines and LocalMotive Low-Waste Market.",
    badge: "Tentative Opening Fall, 2026",
    secondaryLink: {
      label: "Visit 15815 Hwy 97",
      href: "/contact",
    },
  },
  {
    id: "storage",
    number: "02",
    eyebrow: "Warehousing & Cold Chain",
    title: "Storage",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Cold-store-square.png",
    imageAlt: "Temperature-controlled cold storage facility at Summerland Food Hub",
    summary:
      "Temperature-controlled cold, dry, and frozen storage designed to support local crops and value-added products. Integrated wash and pack stations enable efficient preparation, storage, and shipping.",
    bulletHeading: "Our facility includes:",
    bullets: [
      "Cold storage maintained at 2–4°C, with separated bays for apples, pears, soft fruits, and vegetables",
      "Frozen storage and blast chilling at -40°C for all frozen products",
      "Dry storage at 15°C for packaging, finished goods, and ingredients",
    ],
    details: [
      "Built to maintain product quality, streamline operations, and support scale from harvest through to distribution.",
    ],
    contactEmail: "foodhub@localmotive.ca",
  },
  {
    id: "product-development",
    number: "03",
    eyebrow: "Food Science & Co-Packing",
    title: "Product Development",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Food-science.png",
    imageAlt: "Food science and product development lab at Summerland Food Hub",
    summary:
      "From idea to shelf-ready product, we provide the tools, expertise, and infrastructure to help food producers develop, refine, and scale.",
    bulletHeading: "Our facility supports:",
    bullets: [
      "Full-spectrum processing—from washing and prep to cooking, preserving, and finishing",
      "Specialized production including fermentation, smoking, sausage making, freeze drying, and blast freezing",
    ],
    details: [
      "We offer flexible access through hourly rentals or full-service co-packing.",
      "Work directly with our in-house processing team to develop formulations and streamline production. Our advanced packaging systems—vacuum forming, aseptic pouch, and MAP tray sealing—help extend shelf life and elevate product quality.",
      "With integrated portioning, weighing, and pack-line systems, plus ongoing access to new technologies through industry partnerships, we’re built to move products forward.",
    ],
    contactEmail: "science@localmotive.ca",
  },
  {
    id: "commercial-kitchens",
    number: "04",
    eyebrow: "Licensed Shared Space",
    title: "Commercial Kitchens",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Bakery-Square.png",
    imageAlt: "Commercial bakery and shared culinary production kitchen",
    summary:
      "Shared commercial kitchens give local food processors access to licensed space to create, scale, and bring value-added products to market.",
    details: [
      "Equipment for washing, sorting, pitting, coring, chopping, dehydrating, juicing, cooking, preserving, baking, smoking, sausage making, fermenting, blast freezer and freeze drying.",
      "Hourly service rental fee and annual membership fee.",
    ],
    contactEmail: "foodhub@localmotive.ca",
    secondaryLink: {
      label: "View Membership",
      href: "/membership",
    },
  },
  {
    id: "distribution",
    number: "05",
    eyebrow: "Logistics & Freight",
    title: "Distribution",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/02/services_distribution.webp",
    imageAlt: "Refrigerated regional food distribution and logistics at Summerland Food Hub",
    summary:
      "We connect local farm produce and value-added products to markets, buyers, and community outlets across the Okanagan. This makes it easier for producers to sell locally and grow sustainably.",
    bulletHeading: "Our established refrigerated delivery network includes:",
    bullets: [
      "CSA home delivery with a seamless online ordering platform",
      "Wholesale and food service distribution throughout the Okanagan Valley",
    ],
    details: [
      "Through trusted partners, we extend distribution into other regions of BC and beyond.",
      "Our facility is equipped for efficient logistics, including cross-docking, truck dock access, forklift handling, and tractor loading capacity.",
    ],
    contactEmail: "foodhub@localmotive.ca",
  },
  {
    id: "marketing",
    number: "06",
    eyebrow: "Branding & Compliance",
    title: "Marketing",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/marketing.webp",
    imageAlt: "FarmCraft house brand and local Okanagan packaged products",
    summary:
      "Marketing and branding support under an established, trusted brand to help your products reach a wider customer base. We provide guidance on lab testing, nutritional analysis, and labeling, plus the option to sell under the cooperative house brand, FarmCraft.",
    secondaryLink: {
      label: "Explore FarmCraft",
      href: "/about/farmcraft",
    },
  },
] as const;
