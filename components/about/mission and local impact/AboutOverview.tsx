"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Leaf,
  Lightbulb,
  MapPin,
  Sprout,
  Truck,
  Users,
  Utensils,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { DarkCurvedBand } from "@/components/common/DarkCurvedBand";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import {
  BotanicalLeafWatermark,
  FarmCraftEmblem,
  LocalMotiveEmblem,
  OkanaganCentreEmblem,
} from "@/components/home/BrandMarks";
import { AnimatedStatNumber, Reveal } from "@/components/home/MotionPrimitives";

const OVERVIEW_PILLARS = [
  {
    icon: Sprout,
    title: "Scale",
    subtitle: "Shared kitchens & equipment from concept to market",
  },
  {
    icon: Lightbulb,
    title: "Innovate",
    subtitle: "Crop trials, research & value-added food crafting",
  },
  {
    icon: Leaf,
    title: "Reclaim",
    subtitle: "Turning surplus Okanagan produce into local staples",
  },
] as const;

const IMPACT_METRICS = [
  {
    value: 35,
    suffix: "%",
    label: "Regional Retention",
    detail:
      "Of local food stays circulating within the Okanagan food economy rather than leaving the valley.",
  },
  {
    value: 80,
    suffix: "%",
    label: "Lower Shipping Footprint",
    detail:
      "Co-shipping for local farms significantly reduces environmental pollution and distribution costs.",
  },
  {
    value: 8.5,
    suffix: " ac",
    isStaticDecimal: true,
    label: "Integrated Campus",
    detail:
      "Shared facility uniting commercial kitchens, processing, packaging, cold storage, and retail.",
  },
  {
    value: 5,
    suffix: " ac",
    label: "Orchard Test Grounds",
    detail:
      "Dedicated agricultural land for polyculture research, crop trials, and hands-on learning.",
  },
] as const;

const MISSION_HIGHLIGHTS = [
  "Health-inspected commercial kitchens & wet, cold, and dry processing zones",
  "Shared storage bays, vacuum & MAP packaging, and aggregated cold-chain routes",
  "Collaborative home uniting FarmCraft, LocalMotive Co-op, and OFIC",
  "Community-built alongside growers, Indigenous leaders, funders, and educators",
];

const ECOSYSTEM_HUB_ANCHORS = [
  {
    id: "farmcraft",
    title: "FarmCraft",
    role: "Land, Processing & Education",
    description:
      "Connects food production, processing, marketing, and product development on the 8.5-acre property with 5-acre orchard test trials.",
    Emblem: FarmCraftEmblem,
  },
  {
    id: "localmotive",
    title: "LocalMotive Co-op",
    role: "Farmer-Led Cooperative",
    description:
      "A non-profit, community-driven cooperative supporting small-scale farmers, new growers, and buyers across seasonal CSA and wholesale channels.",
    Emblem: LocalMotiveEmblem,
  },
  {
    id: "ofic",
    title: "Okanagan Food & Innovation Centre",
    role: "Strategic R&D Partner",
    description:
      "Provides access to HACCP-ready processing zones, technical expertise, and commercial kitchens empowering regional food entrepreneurs.",
    Emblem: OkanaganCentreEmblem,
  },
] as const;

const UPCOMING_ANCHORS = [
  {
    name: "The Market",
    note: "Local produce, wine & culinary gathering place",
  },
  { name: "Crowsnest Bakery", note: "Handcrafted breads & seasonal pastries" },
  { name: "Narrative Wines", note: "Okanagan Valley tastings & pairings" },
  { name: "Crush Dynamics", note: "Patented natural polyphenol fermentation" },
] as const;

export function AboutOverview() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Split Hero Story */}
        <SplitEditorialHero
          imageSrc="https://summerlandfoodhub.ca/wp-content/uploads/2026/02/about_farmcraft.webp"
          imageAlt="FarmCraft and Summerland Food Hub campus and agricultural grounds"
          circularText="EAT · DRINK · MAKE · HERE · OKANAGAN · "
          circularIcon={<Sprout size={15} strokeWidth={1.8} />}
          eyebrow={
            <PageBreadcrumb
              items={[{ label: "Home", href: "/" }, { label: "About" }]}
            />
          }
          title="The catalyst for"
          titleAccent="transformative agriculture."
          subtitle="Rooted in the heart of Summerland on an 8.5-acre campus, the Food Hub brings together growers, artisans, food-tech pioneers, and community partners to keep fresh local food thriving across the Okanagan."
          primaryAction={
            <Magnet padding={44} magnetStrength={3.5} maxOffset={8}>
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13px] sm:text-[14.5px] font-medium px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-[0_10px_24px_rgba(25,56,39,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group"
              >
                <span>Join the Cooperative</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  className="sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </Magnet>
          }
          secondaryAction={
            <a
              href="#mission-impact"
              className="nav-link-underline py-1.5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] hover:text-[#3A6B40] transition-colors whitespace-nowrap"
            >
              Our mission &amp; impact
            </a>
          }
          pillars={OVERVIEW_PILLARS}
          pillarVariant="compact-3"
        />

        {/* 2. Summerland Food Security Mission */}
        <section
          id="mission-impact"
          className="bg-cream-paper py-7 sm:py-10 lg:py-16 scroll-mt-24 overflow-hidden"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-9 lg:gap-12 items-center">
              <Reveal className="lg:col-span-5" delay={0.05}>
                <div className="relative">
                  <BotanicalLeafWatermark className="hidden sm:block absolute -left-8 -bottom-10 w-36 h-48 -rotate-12 opacity-60 pointer-events-none select-none" />
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#E4E0D4] shadow-[0_20px_48px_-20px_rgba(25,56,39,0.22)]">
                    <Image
                      src="https://summerlandfoodhub.ca/wp-content/uploads/2026/02/about_farmcraft.webp"
                      alt="Okanagan farmers holding freshly harvested heirloom carrots"
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 rounded-2xl border border-white/40"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal
                className="lg:col-span-7 space-y-4 sm:space-y-5"
                delay={0.12}
              >
                <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                  Strengthening Okanagan{" "}
                  <span className="italic text-[#5A8E50] font-medium">
                    food security
                  </span>{" "}
                  together.
                </h2>

                <p className="text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.68] text-[#4E5E52]">
                  Our mission is rooted in collaboration, shared infrastructure,
                  and the belief that local agriculture thrives when farmers and
                  makers support one another. By bringing food production,
                  processing, education, and community gathering spaces under
                  one roof, the Hub lowers capital barriers for small-scale
                  growers while expanding year-round access to fresh regional
                  food.
                </p>

                <p className="text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.68] text-[#4E5E52]">
                  The Summerland Food Hub is the result of a shared vision and
                  the collective efforts of farmers, community members, funders,
                  government partners, Indigenous leaders, local businesses, and
                  volunteers who believed in the power of regional food systems.
                </p>
              </Reveal>
            </div>
            <Reveal>
              <ul className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-[13.5px] sm:text-[14px] text-[#193827]">
                {MISSION_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#E4E0D4] bg-[#FAF9F4] p-3.5"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCE7CE] text-[#2B5836]">
                      <Check size={12} strokeWidth={2.4} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 3. 35% Local Food Impact Narrative & Key Impact Metrics Band */}
        <DarkCurvedBand containerClassName="max-w-[1320px] py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3.5 mb-4">
                <span className="font-serif text-[18px] sm:text-[21px] font-normal sm:font-medium text-[#EBF0E1]">
                  35% Local Food Impact
                </span>
                <span className="h-[1px] w-16 bg-[#84B374]/55" />
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <div className="font-serif text-[46px] sm:text-[70px] font-medium sm:font-bold leading-none tracking-tight text-white shrink-0">
                  <AnimatedStatNumber target={35} suffix="%" />
                </div>
                <div className="border-l border-white/25 pl-4 sm:pl-5 text-[15px] sm:text-[20px] leading-[1.3] font-normal sm:font-medium text-[#EFF4EA] max-w-[230px]">
                  of local food stays within our region
                </div>
              </div>

              <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#D7E2D5]">
                When growers share cold storage, processing lines, and
                refrigerated delivery trucks, far less harvest spoils or gets
                shipped out of valley for low wholesale returns. Co-shipping and
                local value-adding turn seasonal abundance into lasting
                community wealth.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3">
                <Link
                  href="/contact?topic=wholesale"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#A3C962] hover:bg-[#B2D674] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-semibold text-[#12291C] transition-colors whitespace-nowrap"
                >
                  <Truck size={14} className="sm:w-[15px] sm:h-[15px]" />
                  <span>Partner on Distribution</span>
                </Link>
                <Link
                  href="/news"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-medium text-white transition-colors whitespace-nowrap"
                >
                  <span>Read Hub Updates</span>
                  <ArrowRight size={13} className="sm:w-[14px] sm:h-[14px]" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-5">
              {IMPACT_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={0.07 * idx}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xs p-3.5 sm:p-6 transition-colors hover:bg-white/[0.1]">
                    <div className="font-serif text-[26px] sm:text-[42px] font-semibold sm:font-bold leading-none text-[#CFE4C5]">
                      {"isStaticDecimal" in metric && metric.isStaticDecimal ? (
                        <span>
                          {metric.value}
                          {metric.suffix}
                        </span>
                      ) : (
                        <AnimatedStatNumber
                          target={metric.value}
                          suffix={metric.suffix}
                        />
                      )}
                    </div>
                    <h3 className="mt-2 sm:mt-3 font-serif text-[15px] sm:text-[19px] font-semibold text-white leading-snug">
                      {metric.label}
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.58] text-[#DCE6DA]/88">
                      {metric.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </DarkCurvedBand>

        {/* 4. Ecosystem Anchors & Upcoming 2026 Makers */}
        <section className="bg-cream-paper py-7 sm:py-12 lg:py-18">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 sm:space-y-12">
            <div>
              <Reveal className="text-center max-w-2xl mx-auto">
                <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827]">
                  Three pillars sharing one roof
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15.5px] text-[#4E5E52]">
                  The Hub is powered by complementary organizations aligning
                  agriculture, cooperative trade, and food innovation.
                </p>
              </Reveal>

              <div className="mt-5 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {ECOSYSTEM_HUB_ANCHORS.map((partner, idx) => {
                  const Emblem = partner.Emblem;
                  return (
                    <Reveal
                      key={partner.id}
                      delay={0.07 * idx}
                      className="h-full"
                    >
                      <SpotlightCard
                        theme="light"
                        spotlightColor="rgba(90, 142, 80, 0.16)"
                        intensity={0.28}
                        borderGlow={0.55}
                        className="!rounded-[18px] sm:!rounded-[24px] !p-4 sm:!p-7 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] !shadow-[0_8px_24px_rgba(25,56,39,0.04)] h-full flex flex-col"
                      >
                        <div className="flex items-center gap-3 sm:block">
                          <Emblem className="w-9 h-9 sm:w-12 sm:h-12 sm:mb-4 shrink-0" />
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#5A8E50]">
                              {partner.role}
                            </span>
                            <h3 className="mt-0.5 sm:mt-1 font-serif text-[18px] sm:text-[21px] font-semibold text-[#193827] leading-tight">
                              {partner.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-2 sm:mt-2.5 text-[13px] sm:text-[14.5px] leading-[1.5] sm:leading-[1.58] text-[#4E5E52] flex-1">
                          {partner.description}
                        </p>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* Destination Market & Makers Preview (Fall / October 2026) */}
            <Reveal delay={0.1}>
              <div className="rounded-[24px] sm:rounded-[28px] border border-[#DCE4CE] bg-[#EBF0E1] p-5 sm:p-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2B5836]">
                      <Utensils size={14} />
                      Opening Fall 2026 &bull; Eat. Drink. Make. Here.
                    </div>
                    <h2 className="mt-2 font-serif text-[24px] sm:text-[34px] font-semibold text-[#193827] leading-tight">
                      A year-round gathering place at 15815 Hwy 97
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/news/welcome-to-the-market-at-summerland-food-hub"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#193827] hover:text-[#3A6B40] transition-colors"
                    >
                      <span>Read The Market announcement</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {UPCOMING_ANCHORS.map((anchor) => (
                    <div
                      key={anchor.name}
                      className="rounded-xl sm:rounded-2xl border border-[#D3DEC3] bg-white/85 p-3 sm:p-5"
                    >
                      <h3 className="font-serif text-[15px] sm:text-[18px] font-semibold text-[#193827] leading-snug">
                        {anchor.name}
                      </h3>
                      <p className="mt-1 text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed text-[#4E5E52]">
                        {anchor.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-between gap-3.5 sm:gap-4 pt-4 sm:pt-5 border-t border-[#D3DEC3]">
                  <div className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#2B5836]">
                    <Users size={15} className="text-[#5A8E50] shrink-0" />
                    <span>
                      Membership is open for growers, makers, buyers, and
                      community supporters.
                    </span>
                  </div>
                  <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
                    <Magnet padding={28} magnetStrength={3.5} maxOffset={5}>
                      <Link
                        href="/membership"
                        className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#193827] hover:bg-[#234D36] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-medium text-white transition-colors whitespace-nowrap"
                      >
                        <span>Become a Member</span>
                        <ArrowRight size={13} className="sm:w-[14px] sm:h-[14px]" />
                      </Link>
                    </Magnet>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#193827]/20 bg-white hover:bg-[#FAF9F4] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-medium text-[#193827] transition-colors whitespace-nowrap"
                    >
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
