"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Handshake,
  Leaf,
  Leaf2,
  MapPin,
  Sprout,
  SproutIcon,
  Users,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { DarkCurvedBand } from "@/components/common/DarkCurvedBand";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import { LocalMotiveEmblem } from "@/components/home/BrandMarks";
import { Reveal } from "@/components/home/MotionPrimitives";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const FARMER_PILLARS = [
  {
    icon: SproutIcon,
    title: "Grow Together",
    subtitle:
      "Supporting local growers, organic farms & new agricultural opportunities",
  },
  {
    icon: Handshake,
    title: "Connect",
    subtitle:
      "Bringing farmers, producers & buyers together through cooperation",
  },
  {
    icon: Leaf2,
    title: "Sustain",
    subtitle:
      "Building a resilient local food system through shared resources & community",
  },
] as const;

const FARMERS = [
  {
    id: "garnet-hollow",
    name: "Garnet Hollow – That's Us!",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/02/lm_group.webp",
    location: "Summerland, BC",
    description:
      "Our home base organic farm where we grow a variety of vegetables, fruits, and flowers on 12 acres. We choose what we grow with you, our CSA customers in mind.",
  },
  {
    id: "kaleidoscope",
    name: "Kaleidoscope Fruit Ranch",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/Kaleidoscope.png",
    location: "Okanagan, BC",
    description:
      "Kaleidoscope Fruit Ranch is a 10 acres, family-scale orchard, specializing in certified organic Spartan, Ambrosia, Gala, and Pink Lady apples. Katie and Devon also grow small quantities of certified organic cherries, apricots, peaches, table grapes, hardy kiwi, quince, and pears.",
  },
  {
    id: "what-the-fungus",
    name: "What The Fungus",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/34.png",
    location: "Summerland, BC",
    description:
      "What The Fungus, based in Summerland, BC, is a Canadian company specializing in supplying gourmet mushrooms to the culinary industry in the Okanagan. Brian provides fresh and dried mushrooms, DIY kits, and products for small mushroom farms nationwide. Additionally, WTF offers a week-long Mentoring Workshop on mushroom cultivation and mycology.",
  },
  {
    id: "okanagan-wildbrush",
    name: "Okanagan Wildbrush Honey",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/33.png",
    location: "Penticton, BC",
    description:
      "Okanagan Wildbrush Honey is a family-owned apiary in Penticton, BC. We specialize in pure wildflower honey from Okanagan flowers. We also provide bees for fruit growers during the pollination season. We support local agriculture and food sustainability.",
  },
] as const;

export function FarmersView() {
  const [activeFarmer, setActiveFarmer] = useState<
    (typeof FARMERS)[number] | null
  >(null);

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Split Editorial Hero */}
        <SplitEditorialHero
          imageSrc="https://summerlandfoodhub.ca/wp-content/uploads/2026/02/A-farmer-owned-co-op-formed-to-connect-producers-with-buyers-effectively.webp"
          imageAlt="LocalMotive Farmers Network Cooperative members posing together at the farm"
          circularText="LOCALMOTIVE · FARMERS · COOPERATIVE · "
          circularIcon={<Leaf size={15} strokeWidth={1.8} />}
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "The Farmers" },
              ]}
            />
          }
          title="LocalMotive Farmers"
          titleAccent="Network Cooperative"
          subtitle="Cultivating connections that sustain and nourish our community. A farmer-owned cooperative formed to connect producers with buyers effectively."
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
              href="#our-farmers"
              className="nav-link-underline py-1.5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] hover:text-[#3A6B40] transition-colors whitespace-nowrap"
            >
              Meet the farmers
            </a>
          }
          pillars={FARMER_PILLARS}
          pillarVariant="compact-3"
        />

        {/* 2. Dark Curved Cooperative Mission Band */}
        <DarkCurvedBand containerClassName="max-w-[1320px] py-8 sm:py-12 lg:py-16">
          <Reveal className="text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84B374]/40 bg-white/8 px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#CFE4C5]">
              <Leaf size={14} />
              Community-Driven Cooperative
            </div>

            <p className="mt-4 sm:mt-5 font-serif text-[17px] sm:text-[22px] lg:text-[24px] leading-[1.48] sm:leading-[1.52] text-[#EFF4EA]">
              LocalMotive Farmers Network Cooperative is a community-driven
              network of growers strengthening the regional food system. Their
              support for small producers and processors, new farmers, and
              marginalized groups is vital to building a resilient and
              sustainable future for local agriculture — one rooted in shared
              values, community connection, and fresh, regional food.
            </p>

            <div className="mt-6 sm:mt-8 flex items-center justify-center">
              <LocalMotiveEmblem className="w-12 h-12 sm:w-16 sm:h-16 opacity-70" />
            </div>
          </Reveal>
        </DarkCurvedBand>

        {/* 3. Our Farmers & Producers Grid */}
        <section
          id="our-farmers"
          className="bg-cream-paper py-7 sm:py-10 lg:py-16 scroll-mt-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                Meet the Farmers{" "}
                <span className="italic text-[#5A8E50] font-medium">
                  &amp; Producers
                </span>
              </h2>
              <p className="mt-2 sm:mt-2.5 text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.62] text-[#4E5E52]">
                Our cooperative brings together passionate local growers who
                share a commitment to organic, sustainable farming and fresh
                regional food.
              </p>
            </Reveal>

            <div className="mt-6 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {FARMERS.map((farmer, idx) => (
                <Reveal key={farmer.id} delay={0.07 * idx} className="h-full">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(90, 142, 80, 0.16)"
                    intensity={0.28}
                    borderGlow={0.55}
                    className="!rounded-[18px] sm:!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-col"
                  >
                    <div className="relative h-40 sm:h-60 w-full overflow-hidden">
                      <Image
                        src={farmer.image}
                        alt={farmer.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/20 via-transparent to-transparent" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[12px] sm:rounded-[14px] border border-white/40"
                      />
                    </div>

                    <div className="relative flex-1 flex flex-col items-start justify-between text-left p-3.5 sm:px-5 sm:py-5 gap-3">
                      <div>
                        <h3 className="font-serif text-[15.5px] sm:text-[19px] font-semibold text-[#193827] leading-snug">
                          {farmer.name}
                        </h3>
                        <div className="mt-1 inline-flex items-center gap-1 text-[11.5px] sm:text-[13px] text-[#5A8E50] font-medium">
                          <MapPin
                            size={12}
                            strokeWidth={2}
                            className="sm:w-[13px] sm:h-[13px]"
                          />
                          <span>{farmer.location}</span>
                        </div>
                      </div>

                      <div className="w-full pt-2.5 sm:pt-3.5 border-t border-[#E4E0D4]">
                        <button
                          type="button"
                          onClick={() => setActiveFarmer(farmer)}
                          className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13.5px] font-semibold text-[#193827] hover:text-[#3A6B40] transition-colors cursor-pointer group"
                        >
                          <span>View details</span>
                          <ArrowRight
                            size={14}
                            className="text-[#5A8E50] transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. What is a CSA Box? */}
        <section className="bg-cream-paper pb-8 sm:pb-14 lg:pb-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[36px] leading-[1.12] font-semibold text-[#193827]">
                    What is a{" "}
                    <span className="italic text-[#5A8E50] font-medium">
                      CSA Box?
                    </span>
                  </h2>

                  <p className="text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#4E5E52]">
                    Our CSA box is an organic, seasonal box of vegetables and
                    fruits. The produce is sourced firstly from our own organic
                    farm in Summerland BC, then from other local farmers. During
                    the shoulder seasons, we supplement the boxes with high
                    quality, imported organic produce through a reputable,
                    ethical wholesaler in Vancouver. This helps us extend our
                    delivery period while still providing a varied, high quality
                    hamper. Canada only box options are available.
                  </p>

                  <p className="text-[14px] sm:text-[15px] leading-[1.55] sm:leading-[1.7] text-[#4E5E52]">
                    CSA stands for Community Supported Agriculture. These box
                    services are a popular model that help small-scale organic
                    farmers stay viable in the face of global systems. CSA
                    models help to guarantee the farmer a customer base for
                    their produce and cover expenses throughout the year, not
                    only during the growing season.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Magnet padding={30} magnetStrength={3.5} maxOffset={5}>
                      <a
                        href="https://localmotive.ca/csa-box"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13.5px] sm:text-[14px] font-medium px-5 sm:px-6 py-2.5 shadow-[0_8px_20px_rgba(25,56,39,0.18)] transition-all duration-200 hover:-translate-y-0.5 group"
                      >
                        <span>Buy a CSA Box</span>
                        <ExternalLink
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </a>
                    </Magnet>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[700/606] w-full max-w-[500px] mx-auto rounded-2xl overflow-hidden border border-[#E4E0D4] shadow-[0_14px_32px_-16px_rgba(25,56,39,0.14)]">
                    <Image
                      src="https://summerlandfoodhub.ca/wp-content/uploads/2026/02/csa_box.webp"
                      alt="A CSA box filled with fresh organic vegetables and produce from local Okanagan farms"
                      fill
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-xl border border-white/40"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. CTA Banner */}
        <section className="bg-cream-paper pb-10 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <CtaBanner
              eyebrowIcon={<Sprout size={14} />}
              eyebrow="Join the Movement"
              title="Want to sell through the cooperative?"
              description="Enhance community access to food, support local farmers, and improve sustainability by joining the LocalMotive Farmers Network."
              primaryHref="/membership"
              primaryLabel="Become a Member"
              secondaryHref="/contact"
              secondaryLabel="Contact Us"
            />
          </div>
        </section>
      </main>

      {/* Farmer Details Popup */}
      <Dialog
        open={Boolean(activeFarmer)}
        onOpenChange={(open) => {
          if (!open) setActiveFarmer(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden rounded-[24px] border border-[#E4E0D4] bg-[#FAF9F4]">
          {activeFarmer && (
            <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="relative sm:col-span-5 h-52 sm:h-auto sm:min-h-[280px] overflow-hidden">
                <Image
                  src={activeFarmer.image}
                  alt={activeFarmer.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/25 via-transparent to-transparent" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[14px] border border-white/40"
                />
              </div>

              <div className="sm:col-span-7 p-5 sm:p-7 flex flex-col justify-center">
                <DialogHeader>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5A8E50]">
                    <MapPin size={13} strokeWidth={2} />
                    <span>{activeFarmer.location}</span>
                  </div>
                  <DialogTitle className="mt-1 font-serif text-[22px] sm:text-[26px] font-semibold text-[#193827] leading-tight">
                    {activeFarmer.name}
                  </DialogTitle>
                  <DialogDescription className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.62] text-[#4E5E52]">
                    {activeFarmer.description}
                  </DialogDescription>
                </DialogHeader>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
