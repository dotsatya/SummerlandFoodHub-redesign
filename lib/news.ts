export interface NewsArticle {
  id: number;
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
  published: boolean;
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    slug: "welcome-to-the-market-at-summerland-food-hub",
    title: "Welcome To The Market At Summerland Food Hub",
    date: "2026-06-02",
    category: "Recent News",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/The-Market-Rendering-3-768x574.png",
    imageAlt: "Interior rendering of The Market at Summerland Food Hub",
    excerpt:
      "A new destination for local food, wine, and community is coming to Summerland.",
    content: [
      "A new destination for local food, wine, and community is coming to Summerland.",
      "The Market at Summerland Food Hub will bring together some of the Okanagan’s best producers under one roof, creating a vibrant gathering place where visitors can shop, sip, and connect with the people behind their food.",
      "Guests can enjoy fresh baked goods and artisan breads from Crowsnest Bakery, sample and purchase award-winning wines from Narrative Wines, and shop for seasonal produce grown by members of the LocalMotive Farmers Network Cooperative.",
      "The Market will also showcase a growing selection of value-added products made right here at the Summerland Food Hub. From preserves and sauces to specialty foods crafted by local entrepreneurs, visitors will have the opportunity to discover products that celebrate the flavours and creativity of the region.",
      "More than just a marketplace, The Market at Summerland Food Hub will be a place to experience the Okanagan’s food culture firsthand — meeting farmers, supporting local businesses, and learning where your food comes from.",
      "Whether you’re stopping in for a morning coffee and pastry, picking up fresh produce for dinner, enjoying a wine tasting with friends, or exploring locally made products, The Market will offer something for everyone.",
      "Opening Fall 2026.",
      "Eat. Drink. Make. Here.",
    ],
    published: true,
  },
  {
    id: 2,
    slug: "summer-farmers-market",
    title: "Summer Farmers Market",
    date: "2026-07-15",
    category: "Community",
    image: "/images/news/farmers-market.jpg",
    imageAlt: "Local farmers at the summer market",
    excerpt: "Discover fresh seasonal produce from local farmers.",
    content: [
      "Welcome to our summer farmers market.",
      "Meet local growers and discover fresh seasonal produce.",
    ],
    published: true,
  },
];
