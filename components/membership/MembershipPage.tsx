"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Handshake,
  Settings,
  Sprout,
  Tractor,
  Users,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import { BotanicalLeafWatermark } from "@/components/home/BrandMarks";
import { Reveal } from "@/components/home/MotionPrimitives";

const MEMBERSHIP_PATHS = [
  {
    id: "community-support",
    title: "Community Support Member",
    icon: Users,
    image: "/images/home/hero-market.jpg",
    alt: "Community members gathered inside the Summerland Food Hub market",
    description:
      "For individuals, businesses and government organizations who believe in our mission and want to support the cooperative.",
    pdfUrl:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Community-Supporter-Membership_LocalMotive-Farmers-Network-Cooperative-1.pdf",
  },
  {
    id: "farmer-member",
    title: "Farmer Member",
    icon: Tractor,
    image: "/images/home/about-carrots.jpg",
    alt: "Okanagan growers holding freshly harvested heirloom carrots and greens",
    description:
      "For growers and producers involved in farming, storing and supplying produce through the cooperative.",
    pdfUrl:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Farmer-Membership_LocalMotive-Farmers-Network-Cooperative.pdf",
  },
  {
    id: "facility-use",
    title: "Facility Use Member",
    icon: Settings,
    image: "/images/home/offer-kitchens.jpg",
    alt: "Food makers preparing artisanal batches inside a commercial kitchen",
    description:
      "For buyers, suppliers and processors who actively use and support cooperative facilities.",
    pdfUrl:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/05/Facility-Use-Membership_LocalMotive-Farmers-Network-Cooperative.pdf",
  },
] as const;

const COLLABORATION_PILLARS = [
  {
    icon: Sprout,
    title: "Farmer-led",
    subtitle: "Guided by local Okanagan growers",
  },
  {
    icon: Handshake,
    title: "Shared resources",
    subtitle: "Kitchens, cold storage & equipment",
  },
  {
    icon: Users,
    title: "Stronger together",
    subtitle: "Collaborating across our food system",
  },
] as const;

const MEMBERSHIP_FORM_URL =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?channel=0&id=JZdoNQSX1UafjNRzjTHn7CNxdeLkZ1BJnfJiBlSIfNdUQkJHV1Q5RDNVWVZXQjE4QThWTzROOUk0MC4u&origin=Invitation";

export function MembershipPage() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Compact Editorial Hero */}
        <SplitEditorialHero
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Membership" },
              ]}
            />
          }
          title="Cooperative"
          titleAccent="Membership"
          subtitle="Join a non-profit, farmer-led cooperative connecting growers, producers, local businesses and community members across the Okanagan."
          primaryAction={
            <Magnet padding={48} magnetStrength={3.5} maxOffset={8}>
              <a
                href={MEMBERSHIP_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13px] sm:text-[14.5px] font-medium px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-[0_10px_24px_rgba(25,56,39,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group"
              >
                <span>Become a Member</span>
                <ExternalLink
                  size={14}
                  strokeWidth={2}
                  className="sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </Magnet>
          }
          secondaryAction={
            <a
              href="#membership-paths"
              className="inline-flex items-center justify-center rounded-full border border-[#D8D3C4] bg-white/85 hover:bg-white hover:border-[#5A8E50] px-4 py-2.5 sm:px-6 sm:py-3.5 text-[13px] sm:text-[14.5px] font-medium text-[#193827] shadow-xs transition-all duration-200 whitespace-nowrap"
            >
              Explore membership options
            </a>
          }
          pillars={COLLABORATION_PILLARS}
          pillarVariant="compact-3"
        />

        {/* 2. Find Your Place in the Cooperative — 3 Membership Cards + Direct PDF Downloads */}
        <section
          id="membership-paths"
          className="bg-cream-paper py-5 sm:py-10 lg:py-14 scroll-mt-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal className="text-center max-w-4xl mx-auto">
              <h2 className="font-serif text-[22px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                Find your place in the cooperative
              </h2>
              <p className="mt-1.5 sm:mt-2.5 text-[13px] sm:text-[15.5px] leading-[1.45] sm:leading-[1.62] text-[#4E5E52]">
                Choose the membership type that fits your role in our local food
                system.
              </p>
            </Reveal>

            <div className="mt-5 sm:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-7">
              {MEMBERSHIP_PATHS.map((path, idx) => {
                const Icon = path.icon;
                return (
                  <Reveal key={path.id} delay={0.07 * idx} className="h-full">
                    <SpotlightCard
                      theme="light"
                      spotlightColor="rgba(90, 142, 80, 0.16)"
                      intensity={0.28}
                      borderGlow={0.55}
                      className="!rounded-[16px] md:!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-row md:flex-col"
                    >
                      {/* Top / Left Editorial Image */}
                      <div className="relative w-[98px] sm:w-[144px] shrink-0 self-stretch min-h-[112px] md:min-h-0 md:h-40 md:w-full overflow-hidden">
                        <Image
                          src={path.image}
                          alt={path.alt}
                          fill
                          sizes="(max-width: 768px) 144px, 33vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/20 via-transparent to-transparent" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2 sm:inset-3 rounded-[10px] sm:rounded-[14px] border border-white/40"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="relative flex-1 min-w-0 flex flex-col justify-between p-3 sm:p-4 md:items-center md:text-center md:px-5 md:pt-4 md:pb-5">
                        {/* Floating Circular Sage Icon Badge (md+) */}
                        <div className="hidden md:flex relative z-10 -mt-9 mb-2.5 w-10 h-10 rounded-full bg-[#FAF9F4] border border-[#E4E0D4] shadow-sm items-center justify-center text-[#3B6C3E]">
                          <Icon size={19} strokeWidth={1.75} />
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 md:justify-center">
                            <span className="md:hidden inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#EAF0E2] text-[#3B6C3E] shrink-0">
                              <Icon size={13} strokeWidth={1.75} />
                            </span>
                            <h3 className="font-serif text-[15px] sm:text-[18px] md:text-[20px] xl:text-[21px] font-semibold text-[#193827] leading-snug lg:whitespace-nowrap">
                              {path.title}
                            </h3>
                          </div>

                          <p className="mt-1 md:mt-1.5 text-[12px] sm:text-[13.5px] md:text-[14px] leading-[1.45] md:leading-[1.55] text-[#4E5E52] line-clamp-2 md:line-clamp-none">
                            {path.description}
                          </p>
                        </div>

                        {/* Direct Download Benefits PDF */}
                        <div className="mt-2.5 md:mt-4 w-full flex justify-start md:justify-center">
                          <Magnet
                            padding={28}
                            magnetStrength={3.5}
                            maxOffset={5}
                          >
                            <a
                              href={path.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                              className="inline-flex items-center justify-center gap-1.5 md:gap-2 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[11.5px] md:text-[13.5px] font-medium px-3.5 py-1.5 md:px-6 md:py-2.5 shadow-[0_8px_18px_rgba(25,56,39,0.18)] transition-all duration-200 hover:-translate-y-0.5 group"
                            >
                              <Download
                                size={13}
                                strokeWidth={2}
                                className="md:w-[15px] md:h-[15px] text-[#C6E59F] transition-transform duration-200 group-hover:translate-y-0.5"
                              />
                              <span>Download benefits PDF</span>
                            </a>
                          </Magnet>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Dark Organic Curved CTA Band: "Ready to grow with us?" */}
        <section className="relative bg-[#193827] text-white overflow-hidden">
          {/* Top Subtle Organic Wave Cutout */}
          <svg
            viewBox="0 0 1440 54"
            preserveAspectRatio="none"
            className="w-full h-5 sm:h-7 block text-[#F8F7F2]"
            aria-hidden="true"
          >
            <path
              d="M0,0 L1440,0 L1440,22 C1120,56 760,0 420,28 C210,45 90,34 0,18 Z"
              fill="currentColor"
            />
          </svg>

          {/* Botanical Leaf Watermarks Matching Homepage */}
          <BotanicalLeafWatermark className="hidden md:block absolute -left-8 top-2 w-40 h-52 -rotate-12 opacity-40 pointer-events-none select-none" />
          <BotanicalLeafWatermark className="hidden md:block absolute -right-6 -bottom-6 w-44 h-56 rotate-12 opacity-40 pointer-events-none select-none" />

          <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-11">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
                <div className="max-w-xl">
                  <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[38px] leading-[1.12] font-semibold text-white">
                    Ready to grow with us?
                  </h2>
                  <p className="mt-2.5 text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.62] text-[#DCE6DA]">
                    Become part of a collaborative, farmer-led network building
                    a stronger local food system.
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden lg:block h-14 w-px bg-white/18 shrink-0"
                />

                <div className="shrink-0">
                  <Magnet padding={40} magnetStrength={3.5} maxOffset={8}>
                    <a
                      href={MEMBERSHIP_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#A3C962] hover:bg-[#B2D674] text-[#12291C] text-[14.5px] font-semibold px-7 py-3.5 shadow-[0_14px_30px_-10px_rgba(163,201,98,0.55)] transition-colors group"
                    >
                      <span>Start your membership application</span>
                      <ArrowRight
                        size={16}
                        strokeWidth={2.2}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </Magnet>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom Subtle Organic Wave Cutout */}
          <svg
            viewBox="0 0 1440 54"
            preserveAspectRatio="none"
            className="w-full h-5 sm:h-7 block text-[#F8F7F2]"
            aria-hidden="true"
          >
            <path
              d="M0,28 C340,-4 680,52 1040,18 C1220,2 1340,16 1440,30 L1440,54 L0,54 Z"
              fill="currentColor"
            />
          </svg>
        </section>

        {/* 4. A Community Built on Collaboration Strip */}
        <section className="relative bg-cream-paper py-7 lg:py-9 overflow-hidden">
          <BotanicalLeafWatermark className="hidden lg:block absolute -left-10 bottom-0 w-36 h-48 opacity-40 pointer-events-none select-none" />
          <BotanicalLeafWatermark className="hidden lg:block absolute -right-10 top-0 w-36 h-48 rotate-12 opacity-40 pointer-events-none select-none" />

          <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8 text-center">
            <Reveal>
              <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[36px] leading-[1.12] font-semibold text-[#193827]">
                A community built on collaboration
              </h2>

              <p className="mt-2.5 text-[14px] sm:text-[14.5px] text-[#4E5E52]">
                Membership is not required to volunteer &mdash;{" "}
                <Link
                  href="/contact?topic=volunteer"
                  className="font-medium text-[#193827] underline decoration-[#5A8E50]/55 underline-offset-4 hover:text-[#3A6B40] transition-colors"
                >
                  but you&apos;re always welcome to get involved.
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
