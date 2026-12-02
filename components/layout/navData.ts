export interface NavDropdownItem {
  label: string;
  description?: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
    items: [
      {
        label: "Mission & Local Impact",
        href: "/about",
      },
      {
        label: "Farmcraft",
        href: "/about/farmcraft",
      },
      {
        label: "Okanagan Food & Innovation Centre",
        href: "/about/okanagan-food-innovation-hub",
      },
      {
        label: "The Farmers",
        href: "/about/farmers",
      },
      {
        label: "Our Team",
        href: "/about/team",
      },
      {
        label: "Our Partners",
        href: "/about/partners",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      {
        label: "The Market",
        href: "/services#the-market",
      },
      {
        label: "Commercial Kitchens",
        href: "/services#commercial-kitchens",
      },
      {
        label: "Product Development",
        href: "/services#product-development",
      },
      {
        label: "Cold & Dry Storage",
        href: "/services#storage",
      },
      {
        label: "Distribution",
        href: "/services#distribution",
      },
      {
        label: "Marketing",
        href: "/services#marketing",
      },
      {
        label: "CSA Farm Boxes",
        href: "https://localmotive.ca/csa-box",
        external: true,
      },
    ],
  },

  {
    label: "Community",
    href: "/membership",
    items: [
      {
        label: "Become a Member",
        href: "/membership",
      },
      {
        label: "Buy Wholesale",
        href: "/contact?topic=wholesale",
      },
      {
        label: "Volunteer at the Hub",
        href: "/contact?topic=volunteer",
      },
      {
        label: "Buy Farm Direct",
        href: "https://localmotive.ca/csa-box",
        external: true,
      },
    ],
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "News",
    href: "/news",
  },
];
