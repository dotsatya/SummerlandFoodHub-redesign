# 🌿 Summerland Food Hub — Website Redesign

A modern, editorial-style website for the **Summerland Food Hub** — a vibrant destination for local food, agriculture, and community in the Okanagan Valley, BC. Built with Next.js 16 (App Router), Tailwind CSS 4, TypeScript, and a custom botanical motion and UI system.

> **Original site:** [summerlandfoodhub.ca](https://summerlandfoodhub.ca/)
> This project is a complete front-end redesign, re-imagining the user experience with an organic, agricultural aesthetic and smooth motion design.

---

## ✨ Before & After

<table>
  <tr>
    <th>Old Website</th>
    <th>Redesigned Website</th>
  </tr>
  <tr>
    <td><img src="public/transition/old.png" alt="Old Summerland Food Hub website" width="480" /></td>
    <td><img src="public/transition/new.png" alt="New Summerland Food Hub website redesign" width="480" /></td>
  </tr>
</table>

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **Animations** | [Motion](https://motion.dev/) (Framer Motion), `Reveal`, `BlurText`, `CircularText`, `CountUp`, `Magnet` |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (`@base-ui/react`), `SpotlightCard`, custom botanical design system |
| **Icons** | [Pulso Icons](https://pulsoicons.com/) (`pulsoicon-react`) — animated icon set |
| **React** | React 19 |

---

## 📁 Project Structure

```
summerland-food-hub/
├── app/                                            # Next.js App Router pages
│   ├── page.tsx                                    # Home
│   ├── about/
│   │   ├── page.tsx                                # About Overview — mission & impact
│   │   ├── farmers/page.tsx                        # LocalMotive Farmers Cooperative
│   │   ├── team/page.tsx                           # Meet The Team
│   │   ├── okanagan-food-innovation-hub/page.tsx   # OFIC page
│   │   ├── farmcraft/page.tsx                      # FarmCraft — Campus & Anchor Tenants
│   │   └── partners/page.tsx                       # Our Partners + Build Partners
│   ├── services/page.tsx                           # Services showcase & filter
│   ├── events/
│   │   ├── page.tsx                                # Events listing
│   │   └── [slug]/page.tsx                         # Event detail (dynamic)
│   ├── news/
│   │   ├── page.tsx                                # News listing
│   │   └── [slug]/page.tsx                         # Article detail (dynamic)
│   ├── contact/page.tsx                            # Contact form & interactive map
│   └── membership/page.tsx                         # Cooperative membership
│
├── components/
│   ├── about/
│   │   ├── mission and local impact/AboutOverview.tsx  # Mission, impact metrics, ecosystem
│   │   ├── farmers/FarmersView.tsx                     # Farmer profiles + Dialog modal
│   │   ├── Team/TeamView.tsx                           # Team photo grid (4-col)
│   │   ├── OkanaganInnovation/OkanaganInnovationView.tsx  # OFIC processing zones
│   │   ├── farmcraft/FarmcraftView.tsx                 # Campus & Anchor Tenants
│   │   └── Partners/PartnersView.tsx                   # Partners + Design & Build collaborators
│   ├── home/
│   │   ├── HomePage.tsx                            # Home page composition & modals
│   │   ├── HeroSection.tsx                         # Hero banner + 3-pillar strip
│   │   ├── AboutSection.tsx                        # Editorial intro & pull quote
│   │   ├── OfferSection.tsx                        # What We Offer interactive cards
│   │   ├── EcosystemAndImpact.tsx                  # Ecosystem partners & 35% impact band
│   │   ├── GetInvolvedSection.tsx                  # Community pathway cards
│   │   ├── HubModals.tsx                           # Story & service detail dialogs
│   │   ├── MotionPrimitives.tsx                    # Reveal, AnimatedStatNumber, EASE_ORGANIC
│   │   ├── BrandMarks.tsx                          # Custom SVG emblems & watermarks
│   │   └── hubData.ts                              # Home pillars, services & pathways data
│   ├── services/
│   │   ├── ServicesPage.tsx                        # Alternating editorial service showcase
│   │   └── servicesData.ts                         # Service definitions
│   ├── events/
│   │   ├── EventsPage.tsx                          # Events grid with search & filters
│   │   ├── EventDetailsPage.tsx                    # Single event view
│   │   └── eventLoader.ts                          # Event loader & image fallback resolver
│   ├── news/
│   │   ├── NewsPage.tsx                            # News grid with search & filters
│   │   ├── ArticleDetailsPage.tsx                  # Single article view
│   │   └── newsLoader.ts                           # News loader & image fallback resolver
│   ├── contact/ContactPage.tsx                     # Contact form & map
│   ├── membership/MembershipPage.tsx               # Membership tiers & PDF links
│   ├── common/
│   │   ├── CtaBanner.tsx                           # Reusable dark CTA banner
│   │   ├── DarkCurvedBand.tsx                      # Curved dark green showcase band
│   │   ├── PageBreadcrumb.tsx                      # Breadcrumb navigation strip
│   │   ├── SplitEditorialHero.tsx                  # Editorial page header
│   │   └── ThreePillarStrip.tsx                    # Shared 3-column SpotlightCard strip
│   ├── common ui/                                  # React Bits UI & motion primitives
│   │   ├── BlurText.tsx                            # Word-by-word blur-to-focus reveal
│   │   ├── CircularText.tsx                        # Rotating circular badge
│   │   ├── CountUp.tsx                             # Animated number counter
│   │   ├── Magnet.tsx                              # Magnetic cursor hover effect
│   │   └── SpotlightCard.tsx                       # Cursor-following spotlight card
│   ├── ui/                                         # shadcn UI primitives
│   │   ├── button.tsx
│   │   └── dialog.tsx
│   └── layout/
│       ├── Header.tsx                              # Nav with dropdowns & scroll-spy highlight
│       ├── Footer.tsx                              # Footer with newsletter & contact info
│       └── navData.ts                              # Navigation structure
│
├── lib/
│   ├── events.ts                                   # Event data & queries
│   └── news.ts                                     # News/article data
│
└── public/
    ├── images/                                     # Site photography & logo assets
    └── transition/                                 # Before/after comparison screenshots
        ├── old.png                                 # Original summerlandfoodhub.ca
        └── new.png                                 # This redesign
```

---

## 🎨 Design System

The site uses a custom organic/agricultural aesthetic:

| Token | Value | Usage |
|---|---|---|
| **Background** | `#F8F7F2` | Primary page canvas (`bg-cream-paper`) |
| **Card Cream** | `#FAF9F4` | Default card surface |
| **Evergreen** | `#193827` | Primary text, dark bands, buttons |
| **Sage** | `#5A8E50` | Accents, icons, active states |
| **Lime** | `#A3C962` | CTA highlights on dark backgrounds |
| **Border** | `#E4E0D4` | Warm hairline card borders |
| **Hover Border** | `#BFD0B2` | Card border highlight on hover |

**Typography:** Serif headings (editorial feel) with Geist Sans & Geist Mono body/label accents.

### Card System

Cards across the site share a consistent `SpotlightCard` style:

```
SpotlightCard
  !rounded-[26px]
  !bg-[#FAF9F4] hover:!bg-white
  !border-[#E4E0D4] hover:!border-[#BFD0B2]
```

### Inner Frosted Photo Border

Photo containers carry an inner hairline frame overlay for depth:

- **Dark/photo containers:** `border border-white/40`
- **White/light logo containers:** `border border-[#E4E0D4]/60`

Applied consistently across farmer cards & dialog modal, team portraits, service showcase images, event cards, news cards, membership cards, OFIC zone cards, FarmCraft tenant cards, and build partner logo cards.

### Motion Primitives

| Primitive | Usage |
|---|---|
| `Reveal` | Scroll-triggered fade + slide (`components/home/MotionPrimitives.tsx`) |
| `AnimatedStatNumber` | Scroll-triggered count-up metrics (`components/home/MotionPrimitives.tsx`) |
| `BlurText` | Word-by-word blur-to-focus headline animation |
| `CircularText` | Rotating circular badge with hover interaction |
| `Magnet` | Magnetic cursor-following hover effect on CTA buttons |
| `SpotlightCard` | Spotlight that follows the cursor over cards |
| `BotanicalLeafWatermark` | Decorative SVG leaf overlays (`components/home/BrandMarks.tsx`) |

---

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Hero, 3-pillar bar (`Grow` / `Nurture` / `Innovate`), interactive services, ecosystem overview, 35% impact banner |
| `/about` | Mission & food security narrative, 35% impact stats, three ecosystem anchors, upcoming market preview |
| `/about/farmers` | LocalMotive Farmers Cooperative — producer profiles (`grid-cols-2 lg:grid-cols-4`), detail `Dialog` modal, CSA box info |
| `/about/team` | Team photo grid (14 members, 4 cards per row on desktop, left-aligned names, frosted portrait borders) |
| `/about/okanagan-food-innovation-hub` | OFIC pillars, HACCP overview, processing zones (Commercial Kitchen, Wet/Cold Processing, Retail, Packaging) |
| `/about/farmcraft` | FarmCraft campus stats & Anchor Tenants (Crowsnest Bakery, Narrative Wines, Crush Dynamics) |
| `/about/partners` | Partner showcase + "Building Something Worth Waiting For" collaborators (Bronag, MOTIV, Anthology) |
| `/services` | Alternating editorial showcase for The Market, Storage, Product Development, Commercial Kitchens, Distribution, and Marketing |
| `/events` | Filterable events grid with compact horizontal cards on mobile (`flex-row md:flex-col`) |
| `/events/[slug]` | Event detail with date, schedule, highlights, and registration CTA |
| `/news` | Searchable news grid with category filtering |
| `/news/[slug]` | Full article view with reading-time estimate & share link |
| `/contact` | 2-column dark-orchard contact form, topic pills, embedded Google Map |
| `/membership` | Cooperative membership tiers with downloadable benefits PDFs |

---

## 🛠️ Getting Started

### Prerequisites

- **Node.js** 18.17+ (recommended: 20+)
- **npm** (comes with Node.js)

### Installation

```bash
git clone <repository-url>
cd summerland-food-hub
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

### Lint & Type Check

```bash
npx tsc --noEmit
npm run lint
```

---

## 🔧 Development Conventions

- **Icons:** Always use `pulsoicon-react` — do not use `lucide-react`
- **TypeScript:** Run `npx tsc --noEmit` after edits to keep types clean
- **Mobile-first:** Compact `flex-row md:flex-col` card layouts on small viewports
- **Inner photo border:** Photo containers include a `pointer-events-none absolute` hairline border overlay

---

## 🌐 Original Website

This project is a redesign of the existing Summerland Food Hub WordPress site:

**🔗 [summerlandfoodhub.ca](https://summerlandfoodhub.ca/)**

### What Changed

| Area | Before | After |
|---|---|---|
| **Framework** | WordPress / Elementor | Next.js App Router (SSG) |
| **Design language** | Standard template | Custom organic/editorial aesthetic |
| **Navigation** | Flat menu | Structured dropdowns with active section highlighting |
| **Animations** | None | Scroll reveals, blur-text, magnetic & spotlight interactions |
| **Performance** | Heavy page-builder | Static generation + optimized images |
| **Information Architecture** | Flat pages | Organized under About / Services / Community |
| **Card system** | Inconsistent | Uniform `SpotlightCard` with frosted photo borders |
| **Mobile layout** | Minimal responsive | Mobile-first compact `flex-row` cards |

---

## 📝 License

Private project — not open source. Developed by **CodeWarrior Technologies** for the Summerland Food Hub / LocalMotive cooperative.
