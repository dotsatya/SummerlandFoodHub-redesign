"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ExternalLink,
  FlaskConical,
  MapPin,
  Package,
  Sprout,
  Truck,
  Users,
  Utensils,
  Wine,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { DarkCurvedBand } from "@/components/common/DarkCurvedBand";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import {
  BotanicalLeafWatermark,
  FarmCraftEmblem,
} from "@/components/home/BrandMarks";
import {
  AnimatedStatNumber,
  Reveal,
} from "@/components/home/MotionPrimitives";

const FARMCRAFT_PILLARS = [
  {
    icon: Sprout,
    title: "Polyculture & Crop Trials",
    subtitle: "5-acre orchard test grounds for research & hands-on learning.",
  },
  {
    icon: Package,
    title: "Processing & Packaging",
    subtitle: "Marketing, packaging & product development under one roof.",
  },
  {
    icon: Users,
    title: "Education & Community",
    subtitle: "Tours, workshops & shared home for local growers.",
  },
] as const;

const CAMPUS_STATS = [
  {
    value: 80,
    suffix: "%",
    label: "Co-Shipping Impact",
    detail:
      "Co-shipping for local farms can reduce environmental pollution and costs.",
  },
  {
    value: "8.5 ac",
    label: "Hub Property",
    detail:
      "A state-of-the-art facility for food processing, packaging, and storage.",
  },
  {
    value: "5 ac",
    label: "Orchard Test Grounds",
    detail:
      "Dedicated space for research, crop trials, and hands-on community learning.",
  },
] as const;

const ANCHOR_TENANTS = [
  {
    id: "crowsnest",
    eyebrow: "Eat. Here.",
    icon: Utensils,
    name: "Crowsnest Bakery",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/CrowsnestBakery.webp",
    alt: "Artisan sourdough loaves and pastries from Crowsnest Bakery",
    description:
      "Crowsnest Bakery is known for its handcrafted, small-batch baking rooted in quality ingredients and thoughtful technique. From naturally leavened breads to seasonal pastries, everything is made with care, offering a perfect balance of comfort and elevated flavour.",
    opening: "Tentative Opening October, 2026",
  },
  {
    id: "narrative",
    eyebrow: "Drink. Here.",
    icon: Wine,
    name: "Narrative Wines",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Narrative-Wines.webp",
    alt: "Collection of Okanagan Valley Narrative Wines bottles",
    description:
      "The Okanagan is a region of stunning extremes and is one of the rarest wine-growing places in the world. Narrative is a collection of wines that tells the story of what is most exciting about the Okanagan Valley: geological & climatic diversity in a wine region that spans 120 km from north to South. Discover Narrative wines; a story worth sharing.",
    opening: "Tentative Opening October, 2026",
  },
  {
    id: "crush-dynamics",
    eyebrow: "Make. Here.",
    icon: FlaskConical,
    name: "Crush Dynamics",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/crush-dynamics-food.jpg",
    alt: "Okanagan vineyards powering Crush Dynamics natural fermentation",
    description:
      "Crush Dynamics™ is an innovative food tech company that has developed a patented process that activates polyphenols and fibers through naturally controlled fermentation of grape pomace using authentic microorganisms selected from nature. Our food ingredient solution features active polyphenols and fibers that elevates flavors and improves texture, reduces the requirement for sugar and sweeteners, extends shelf life, while maintaining quality in various food formulations.",
    opening: "Tentative Opening October, 2026",
  },
] as const;

export function FarmcraftView() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Split Editorial Hero */}
        <SplitEditorialHero
          imageSrc="/images/farmcraft/hero-campus.jpg"
          imageAlt="FarmCraft timber-and-steel pavilion and organic orchards at the Summerland Food Hub"
          circularText="FARMCRAFT · EAT · DRINK · MAKE · HERE · "
          circularIcon={<Sprout size={15} strokeWidth={1.8} />}
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Farmcraft" },
              ]}
            />
          }
          title="FarmCraft at the"
          titleAccent="Summerland Food Hub"
          subtitle="The land and facilities designed to strengthen our regional food system through local food processing, agricultural innovation, and new economic opportunities for farmers, processors, and producers."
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
              href="#catalyst"
              className="nav-link-underline py-1.5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] hover:text-[#3A6B40] transition-colors whitespace-nowrap"
            >
              Explore the campus
            </a>
          }
          pillars={FARMCRAFT_PILLARS}
          pillarVariant="grid-2-3"
        />

        {/* 2. The Catalyst for Transformative Agriculture */}
        <section
          id="catalyst"
          className="bg-cream-paper py-7 sm:py-10 lg:py-16 scroll-mt-24 overflow-hidden"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-9 lg:gap-12 items-center">
              <Reveal className="lg:col-span-5" delay={0.05}>
                <div className="relative">
                  <BotanicalLeafWatermark className="hidden sm:block absolute -left-8 -bottom-10 w-36 h-48 -rotate-12 opacity-60 pointer-events-none select-none" />
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#E4E0D4] shadow-[0_20px_48px_-20px_rgba(25,56,39,0.22)]">
                    <Image
                      src="/images/farmcraft/campus-grounds.jpg"
                      alt="Growers inspecting polyculture crops and orchard test grounds at FarmCraft"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 rounded-2xl border border-white/40"
                    />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl border border-white/60 bg-[#F8F7F2]/92 backdrop-blur-md p-3 sm:p-4 flex items-center gap-3 shadow-lg">
                      <FarmCraftEmblem className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                      <div>
                        <div className="font-serif text-[14.5px] sm:text-[16px] font-semibold text-[#193827] leading-tight">
                          FarmCraft Campus
                        </div>
                        <div className="text-[11.5px] sm:text-[12.5px] text-[#4E5E52]">
                          Production, processing &amp; education under one roof
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal
                className="lg:col-span-7 space-y-4 sm:space-y-5"
                delay={0.12}
              >
                <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                  The Catalyst for{" "}
                  <span className="italic text-[#5A8E50] font-medium">
                    Transformative Agriculture
                  </span>
                </h2>

                <p className="text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.68] text-[#4E5E52]">
                  Located in the heart of the Okanagan, the Summerland Food Hub
                  is home to FarmCraft, the land and facilities designed to
                  strengthen our regional food system through local food
                  processing, agricultural innovation, and new economic
                  opportunities for farmers, processors, and producers.
                </p>

                <p className="text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.68] text-[#4E5E52]">
                  FarmCraft brings together food production, processing,
                  education, and community connection under one roof. Through
                  tours, hands-on learning, polyculture growing, and support
                  services such as marketing, packaging, and product
                  development, it helps local food businesses grow while
                  increasing access to fresh, locally produced food.
                </p>

                <p className="text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.68] text-[#4E5E52]">
                  As the shared home of the{" "}
                  <Link
                    href="/about/farmers"
                    className="font-medium text-[#193827] underline decoration-[#75A761] underline-offset-4 hover:text-[#3A6B40] transition-colors"
                  >
                    LocalMotive Farmers Network Cooperative
                  </Link>{" "}
                  and the{" "}
                  <Link
                    href="/about/okanagan-food-innovation-hub"
                    className="font-medium text-[#193827] underline decoration-[#75A761] underline-offset-4 hover:text-[#3A6B40] transition-colors"
                  >
                    Okanagan Food &amp; Innovation Centre
                  </Link>
                  , FarmCraft supports regional food security, sustainable
                  agriculture, and a thriving local food economy.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Dark Curved Band: State-of-the-Art Facility & Orchard Test Grounds */}
        <DarkCurvedBand containerClassName="max-w-[1320px] py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#84B374]/40 bg-white/8 px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#CFE4C5]">
                <Truck size={14} />
                Facility &amp; Orchard Test Grounds
              </div>

              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-white">
                State-of-the-Art Facility and Orchard Test Grounds
              </h2>

              <p className="text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#D7E2D5]">
                At the heart of the 8.5-acre property is a state-of-the-art
                facility for food processing, packaging, and storage.
              </p>

              <p className="text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#D7E2D5]">
                Surrounding the facility, the 5-acre orchard test area provides
                space for research, crop trials, and hands-on learning
                opportunities that connect local growers, students, and the
                community.
              </p>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
              {CAMPUS_STATS.map((stat, idx) => (
                <Reveal key={stat.label} delay={0.07 * idx}>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xs p-4 sm:p-6 flex flex-row sm:flex-col lg:flex-row items-center sm:items-start lg:items-center gap-3.5 sm:gap-3 lg:gap-4 hover:bg-white/[0.1] transition-colors">
                    <div className="font-serif text-[28px] sm:text-[38px] lg:text-[44px] font-medium sm:font-bold leading-none text-[#C6E59F] shrink-0 min-w-[82px] sm:min-w-0 lg:min-w-[110px]">
                      {typeof stat.value === "number" ? (
                        <AnimatedStatNumber
                          target={stat.value}
                          suffix={stat.suffix}
                        />
                      ) : (
                        <span>{stat.value}</span>
                      )}
                    </div>
                    <div className="border-l border-white/15 pl-3.5 sm:border-l-0 sm:pl-0 lg:border-l lg:pl-5">
                      <h3 className="font-serif text-[16px] sm:text-[18px] font-semibold text-white">
                        {stat.label}
                      </h3>
                      <p className="mt-0.5 sm:mt-1 text-[12.5px] sm:text-[13.5px] leading-snug sm:leading-relaxed text-[#DCE6DA]/88">
                        {stat.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </DarkCurvedBand>

        {/* 4. Eat. Drink. Make. Here. — Anchor Makers Opening Fall 2026 */}
        <section className="bg-cream-paper py-8 sm:py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 sm:space-y-12">
            <div>
              <Reveal className="max-w-2xl">
                <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A8E50]">
                  Eat · Drink · Make · Here
                </span>
                <h2 className="mt-2 font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                  Inside the{" "}
                  <span className="italic text-[#5A8E50] font-medium">
                    FarmCraft Hub
                  </span>
                </h2>
                <p className="mt-2 text-[14px] sm:text-[15.5px] text-[#4E5E52]">
                  Culinary makers, Okanagan winemakers, and food-tech innovators
                  coming together under one roof.
                </p>
              </Reveal>

              <div className="mt-6 sm:mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {ANCHOR_TENANTS.map((tenant, idx) => {
                  const Icon = tenant.icon;
                  return (
                    <Reveal
                      key={tenant.id}
                      delay={0.07 * idx}
                      className="h-full"
                    >
                      <SpotlightCard
                        theme="light"
                        spotlightColor="rgba(90, 142, 80, 0.16)"
                        intensity={0.28}
                        borderGlow={0.55}
                        className="!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-col"
                      >
                        <div className="relative h-40 sm:h-48 w-full overflow-hidden">
                          <Image
                            src={tenant.image}
                            alt={tenant.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 33vw"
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

                          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5A8E50] mb-1">
                            {tenant.eyebrow}
                          </span>
                          <h3 className="font-serif text-[19px] sm:text-[21px] font-semibold text-[#193827] leading-snug">
                            {tenant.name}
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4E5E52] flex-1">
                            {tenant.description}
                          </p>
                          <div className="mt-4 pt-3.5 w-full border-t border-[#E4E0D4] inline-flex items-center justify-center gap-2 font-mono text-[11px] font-medium text-[#2B5836]">
                            <Calendar size={13} className="text-[#5A8E50]" />
                            <span>{tenant.opening}</span>
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <CtaBanner
              eyebrowIcon={<Sprout size={14} />}
              eyebrow="15815 Hwy 97 · Summerland, BC"
              title="Grow, process, and connect at FarmCraft."
              description="Join the Summerland Food Hub community as a member or reach out to learn more about tours, crop trials, and upcoming 2026 openings."
              primaryHref="/membership"
              primaryLabel="Become a Member"
              secondaryHref="/contact"
              secondaryLabel="Contact Us"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
