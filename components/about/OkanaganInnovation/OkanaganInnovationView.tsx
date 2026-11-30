"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Droplet,
  Leaf,
  Lightbulb,
  Package,
  Scale,
  ShieldCheck,
  Snowflake,
  Sprout,
  Store,
  Utensils,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { DarkCurvedBand } from "@/components/common/DarkCurvedBand";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import { Reveal } from "@/components/home/MotionPrimitives";

const OFIC_PILLARS = [
  {
    icon: Scale,
    title: "Process",
    subtitle: "Equipment & facilities",
  },
  {
    icon: Lightbulb,
    title: "Innovate",
    subtitle: "Research & development",
  },
  {
    icon: Leaf,
    title: "Reclaim",
    subtitle: "Surplus to marketable goods",
  },
] as const;

const FACILITY_BADGES = [
  { label: "~50% Building Footprint", note: "Dedicated shared hub wing" },
  { label: "HACCP Certified Facility", note: "Food-safety ready zones" },
  { label: "R&D & Technical Expertise", note: "Concept-to-shelf support" },
] as const;

const CORE_PROCESSING_ZONES = [
  {
    id: "commercial-kitchen",
    title: "Commercial Kitchen",
    icon: Utensils,
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Bakery-1.png",
    alt: "Bakers and culinary makers preparing artisan batches inside the commercial bakery kitchen",
    description: "Roasting, frying, and baking at an industrial scale.",
  },
  {
    id: "wet-processing",
    title: "Wet Processing Zone",
    icon: Droplet,
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Steam-Kettle-1024x682.png",
    alt: "Commercial steam kettle equipment in the wet processing zone",
    description: "Soups, beverages, fermented products, and juicing.",
  },
  {
    id: "cold-processing",
    title: "Cold Processing Zone",
    icon: Snowflake,
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Sausage-walk-1024x682.png",
    alt: "Food processor inspecting chilled racks in the cold processing zone",
    description: "Extrusion/cooking of meats and alternative protein-forming.",
  },
  {
    id: "retail-zone",
    title: "Retail Zone",
    icon: Store,
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/retail_large.webp",
    alt: "Shelves stocked with locally made preserves, produce, and artisanal foods",
    description: "For clients to position and showcase products.",
  },
  {
    id: "packaging-zone",
    title: "Packaging Zone",
    icon: Package,
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/marketing.webp",
    alt: "Dried local Okanagan produce and packaged food pouches ready for market",
    description:
      "Specialized packaging solutions with the availability of MAP (Modified Atmosphere Packaging) & Vacuum Packing.",
  },
] as const;

export function OkanaganInnovationView() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Split Editorial Hero */}
        <SplitEditorialHero
          imageSrc="https://summerlandfoodhub.ca/wp-content/uploads/2026/02/services_product.webp"
          imageAlt="Culinary chefs and food entrepreneurs collaborating in a bright commercial test kitchen"
          circularText="OKANAGAN FOOD & INNOVATION CENTRE · "
          circularIcon={<Utensils size={15} strokeWidth={1.8} />}
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Okanagan Food & Innovation Centre" },
              ]}
            />
          }
          title="Okanagan Food &"
          titleAccent="Innovation Centre"
          subtitle="Increasing access to specialized food processing equipment, HACCP-certified zones, and market-readiness support for local growers and emerging regional processors."
          primaryAction={
            <Magnet padding={44} magnetStrength={3.5} maxOffset={8}>
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13px] sm:text-[14.5px] font-medium px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-[0_10px_24px_rgba(25,56,39,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group"
              >
                <span>Become a Member</span>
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
              href="#processing-zones"
              className="nav-link-underline py-1.5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] hover:text-[#3A6B40] transition-colors whitespace-nowrap"
            >
              Explore processing zones
            </a>
          }
          pillars={OFIC_PILLARS}
          pillarVariant="compact-3"
        />

        {/* 2. Non-Profit Innovation Overview */}
        <section className="bg-cream-paper py-7 sm:py-10 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl border border-[#E4E0D4] bg-white p-6 sm:p-10 shadow-xs flex items-center justify-center">
                    <Image
                      src="https://summerlandfoodhub.ca/wp-content/uploads/2026/06/INNOVATION-CENTRE-1024x512.png"
                      alt="Okanagan Food & Innovation Centre official mark"
                      width={525}
                      height={263}
                      className="w-full max-w-[300px] sm:max-w-[340px] h-auto object-contain"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[36px] leading-[1.12] font-semibold text-[#193827]">
                    Empowering regional food{" "}
                    <span className="italic text-[#5A8E50] font-medium">
                      makers &amp; processors.
                    </span>
                  </h2>

                  <p className="text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#4E5E52]">
                    The OFIC is a non-profit project focused on increasing
                    access to equipment and services for existing and aspiring
                    food processors in the region. The OFIC will provide support
                    for the development and marketing of new and emerging food
                    products, with a focus on locally grown products &amp;
                    opportunities for collaboration with local producers.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Magnet padding={30} magnetStrength={3.5} maxOffset={5}>
                      <Link
                        href="/membership"
                        className="inline-flex items-center gap-2 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13.5px] sm:text-[14px] font-medium px-5 sm:px-6 py-2.5 shadow-[0_8px_20px_rgba(25,56,39,0.18)] transition-colors group"
                      >
                        <span>Apply for Facility Access</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </Magnet>
                    <Link
                      href="/contact"
                      className="text-[13.5px] sm:text-[14px] font-medium text-[#193827] hover:text-[#3A6B40] transition-colors nav-link-underline py-1"
                    >
                      Schedule a facility inquiry
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Dark Curved Partner Band: Strategic Partnership & HACCP Facility */}
        <DarkCurvedBand containerClassName="max-w-[1320px] py-8 sm:py-12 lg:py-16">
          <Reveal className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84B374]/40 bg-white/8 px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#CFE4C5]">
              <ShieldCheck size={14} />
              Strategic Partner within Okanagan Food Hub
            </div>

            <p className="mt-4 sm:mt-5 font-serif text-[17px] sm:text-[22px] lg:text-[24px] leading-[1.48] sm:leading-[1.52] text-[#EFF4EA]">
              The Okanagan Food and Innovation Centre (OFIC), a Strategic
              Partner, will serve as a key member of the Okanagan Food Hub. OFIC
              will occupy approximately half of the building and provide members
              with access to a HACCP certified facility designed to support a
              range of processing applications. Members and clients will benefit
              from specialized processing zones, technical expertise, and
              commercial kitchens that enable research and development of
              innovative food products for the local community.
            </p>

            <div className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 text-left">
              {FACILITY_BADGES.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 sm:px-5 sm:py-4"
                >
                  <div className="font-serif text-[16px] sm:text-[17px] font-semibold text-[#C6E59F]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[12.5px] sm:text-[13px] text-[#DCE6DA]/85">
                    {item.note}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </DarkCurvedBand>

        {/* 4. Core Processing Zones Showcase */}
        <section
          id="processing-zones"
          className="bg-cream-paper pt-8 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 scroll-mt-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                Core Processing Zones
              </h2>
              <p className="mt-2 sm:mt-2.5 text-[14px] sm:text-[15.5px] text-[#4E5E52]">
                Purpose-built, inspected rooms supporting small-batch trials,
                scale-up manufacturing, packaging, and direct market showcase.
              </p>
            </Reveal>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
              {CORE_PROCESSING_ZONES.map((zone, idx) => {
                const Icon = zone.icon;
                const spanClass =
                  idx < 3
                    ? "lg:col-span-2"
                    : idx === 3
                      ? "lg:col-span-3"
                      : "md:col-span-2 lg:col-span-3";
                return (
                  <Reveal
                    key={zone.id}
                    delay={0.06 * idx}
                    className={`h-full ${spanClass}`}
                  >
                    <SpotlightCard
                      theme="light"
                      spotlightColor="rgba(90, 142, 80, 0.16)"
                      intensity={0.28}
                      borderGlow={0.55}
                      className="!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-col"
                    >
                      <div className="relative h-36 sm:h-44 w-full overflow-hidden">
                        <Image
                          src={zone.image}
                          alt={zone.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/20 via-transparent to-transparent" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[12px] sm:rounded-[14px] border border-white/40"
                        />
                      </div>

                      <div className="relative flex-1 flex flex-col items-center text-center px-5 pt-4 pb-6">
                        <div className="relative z-10 -mt-9 mb-2.5 w-10 h-10 rounded-full bg-[#FAF9F4] border border-[#E4E0D4] shadow-sm flex items-center justify-center text-[#3B6C3E]">
                          <Icon size={19} strokeWidth={1.75} />
                        </div>

                        <h3 className="font-serif text-[19px] sm:text-[20px] font-semibold text-[#193827] leading-snug">
                          {zone.title}
                        </h3>

                        <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4E5E52] flex-1">
                          {zone.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-8 sm:mt-12">
              <CtaBanner
                eyebrowIcon={<Sprout size={14} />}
                eyebrow="Facility Access & R&D"
                title="Ready to test or scale a new food product?"
                description="Apply as a Facility Use Member or book a consultation to explore equipment scheduling and R&D support."
                primaryHref="/membership"
                primaryLabel="Become a Member"
                secondaryHref="/contact"
                secondaryLabel="Contact Us"
                delay={0.14}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
