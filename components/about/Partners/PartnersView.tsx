"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Handshake,
  Heart,
  Sprout,
} from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { DarkCurvedBand } from "@/components/common/DarkCurvedBand";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import { LocalMotiveEmblem } from "@/components/home/BrandMarks";
import { Reveal } from "@/components/home/MotionPrimitives";

const HERO_IMAGE =
  "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Okanagan-Food-Hub-Ground-Breaking-2025-37-1024x769.jpg";

const PARTNERS_IMAGE =
  "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Our-Partners-1.png";

const BUILD_PARTNERS = [
  {
    id: "bronag",
    title: "Our Trusted Building Experts in The Okanagan",
    logo: "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/bc_logo.webp",
    logoAlt: "Bronag Contracting Ltd. logo",
    description:
      "Bronag Contracting Ltd. is a family owned and operated Kelowna based construction company proudly serving all areas of the Okanagan.",
    href: "https://www.bronag.ca/",
  },
  {
    id: "motiv",
    title:
      "We Celebrate the Links Between Food Systems and our Collective Future",
    logo: "https://summerlandfoodhub.ca/wp-content/uploads/2026/03/motiv_logo.webp",
    logoAlt: "MOTIV Architects Inc. logo",
    description:
      "Based in Vancouver, we’re a collaborative group of thoughtful and compassionate people using our collective design, communication, and facilitation skills to help communities thrive.",
    href: "https://www.motivarchitects.ca/",
  },
  {
    id: "anthology",
    title:
      "Working Together sparks creativity and leads to truly innovative and impactful designs",
    logo: "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Anthology_Logos_Black.png",
    logoAlt: "Anthology interior design logo",
    description:
      "At the core of our design philosophy is the belief that interior design should be a reflection of the client’s personality, lifestyle, and aspirations.",
    href: null,
  },
] as const;

const VALUES = [
  {
    icon: Handshake,
    title: "Shared Vision",
    subtitle: "Working together for a stronger local food system.",
  },
  {
    icon: Sprout,
    title: "Community Impact",
    subtitle: "Creating opportunities through collaboration.",
  },
  {
    icon: Heart,
    title: "Grateful Partnership",
    subtitle: "Celebrating those who make this possible.",
  },
] as const;

export function PartnersView() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Split Editorial Hero */}
        <SplitEditorialHero
          imageSrc={HERO_IMAGE}
          imageAlt="Summerland Food Hub groundbreaking ceremony"
          circularText="Our Partners & Supporters · "
          circularIcon={<Handshake size={15} strokeWidth={1.8} />}
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Our Partners" },
              ]}
            />
          }
          title="Our Partners &"
          titleAccent="Supporters"
          subtitle="Strong communities grow together. Discover the partners, supporters and changemakers who helped bring the Summerland Food Hub vision to life."
          primaryAction={
            <Magnet padding={44} magnetStrength={3.5} maxOffset={8}>
              <Link
                href="#our-partners"
                className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13px] sm:text-[14.5px] font-medium px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-[0_10px_24px_rgba(25,56,39,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group"
              >
                <span>Meet Our Partners</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  className="sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </Magnet>
          }
          secondaryAction={
            <Link
              href="/contact"
              className="nav-link-underline py-1.5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] whitespace-nowrap"
            >
              Get in Touch
            </Link>
          }
          pillars={VALUES}
          pillarVariant="grid-2-3"
        />

        {/* 2. Appreciation Section */}
        <DarkCurvedBand containerClassName="max-w-[1320px] py-6 sm:py-10 lg:py-12">
          <Reveal className="mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#84B374]/40 bg-white/5 px-3.5 py-1 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#CFE4C5]">
              <Heart size={13} />
              With Gratitude
            </div>

            <h2 className="mt-3.5 sm:mt-4 font-serif text-[24px] sm:text-[32px] lg:text-[38px] font-semibold leading-tight text-white">
              A Shared Vision.
              <span className="block italic font-medium text-[#A8CA86]">
                A Collective Achievement.
              </span>
            </h2>

            <p className="mx-auto mt-3 sm:mt-4 max-w-4xl text-[13.5px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.7] text-[#E1EADF]">
              The Summerland Food Hub is the result of a shared vision and the
              collective efforts of farmers, community members, funders,
              government partners, Indigenous leaders, businesses, volunteers,
              and champions who believed in the power of local food. We are
              grateful to everyone who helped bring this project to life.
            </p>

            <div className="mt-4 sm:mt-6 flex justify-center">
              <LocalMotiveEmblem className="h-10 w-10 sm:h-14 sm:w-14 opacity-75" />
            </div>
          </Reveal>
        </DarkCurvedBand>

        {/* 3. Partners Showcase */}
        <section
          id="our-partners"
          className="bg-cream-paper py-6 sm:py-9 lg:py-12 scroll-mt-24"
        >
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <h2 className="font-serif text-[24px] sm:text-[34px] lg:text-[38px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#193827]">
                The People Behind{" "}
                <span className="italic font-medium text-[#5A8E50]">
                  The Food Hub
                </span>
              </h2>

              <p className="mt-2 sm:mt-3 text-[13.5px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.65] text-[#4E5E52]">
                Every partnership represents a shared commitment to
                strengthening local agriculture, supporting producers and
                building a more sustainable regional food system.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-4 sm:mt-7">
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(90,142,80,0.12)"
                intensity={0.2}
                borderGlow={0.4}
                spotlightSize={380}
                className="!overflow-hidden !rounded-[18px] sm:!rounded-[24px] !border !border-[#E4E0D4] !bg-[#FFFFFF] !p-2.5 sm:!p-4 lg:!p-6 !shadow-[0_14px_40px_rgba(25,56,39,0.05)]"
              >
                <div className="relative w-full overflow-hidden rounded-[12px] sm:rounded-[16px] bg-white">
                  <Image
                    src={PARTNERS_IMAGE}
                    alt="Organizations, partners and supporters of the Summerland Food Hub"
                    width={2000}
                    height={1400}
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.18} className="mt-4 sm:mt-6 text-center">
              <p className="font-serif text-[15.5px] sm:text-[18px] italic text-[#526256]">
                Together, we make local food stronger.
              </p>
              <div className="mx-auto mt-2.5 sm:mt-3 h-[2px] w-14 rounded-full bg-[#75A761]" />
            </Reveal>
          </div>
        </section>

        {/* 4. Building Something Worth Waiting For */}
        <section className="bg-cream-paper pb-6 sm:pb-10 lg:pb-12">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <Reveal className="max-w-2xl">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5A8E50]">
                Design &amp; Construction Collaborators
              </span>
              <h2 className="mt-1.5 font-serif text-[24px] sm:text-[34px] lg:text-[36px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                Building Something{" "}
                <span className="italic text-[#5A8E50] font-medium">
                  Worth Waiting For
                </span>
              </h2>
            </Reveal>

            <div className="mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
              {BUILD_PARTNERS.map((partner, idx) => (
                <Reveal key={partner.id} delay={0.07 * idx} className="h-full">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(90, 142, 80, 0.16)"
                    intensity={0.28}
                    borderGlow={0.55}
                    className="!rounded-[22px] sm:!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-col"
                  >
                    <div className="relative h-36 sm:h-40 w-full bg-white border-b border-[#E4E0D4] p-2 flex items-center justify-center overflow-hidden">
                      <Image
                        src={partner.logo}
                        alt={partner.logoAlt}
                        width={320}
                        height={160}
                        className="h-full max-h-32 sm:max-h-36 w-auto object-contain"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[12px] sm:rounded-[14px] border border-[#E4E0D4]/60"
                      />
                    </div>

                    <div className="flex-1 flex flex-col p-4 sm:p-6 text-left">
                      <h3 className="font-serif text-[17px] sm:text-[19px] font-semibold text-[#193827] leading-snug">
                        {partner.title}
                      </h3>

                      <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[14px] leading-[1.55] text-[#4E5E52] flex-1">
                        {partner.description}
                      </p>

                      {partner.href && (
                        <div className="mt-3 sm:mt-4 pt-3 border-t border-[#E4E0D4]">
                          <a
                            href={partner.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#193827] hover:text-[#3A6B40] transition-colors group"
                          >
                            <span>Learn More</span>
                            <ExternalLink
                              size={13}
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Final CTA */}
        <section className="bg-[#F8F7F2] pb-7 sm:pb-10 lg:pb-14">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <CtaBanner
              eyebrowIcon={<Sprout size={14} />}
              eyebrow="Growing Together"
              title="Become Part of Our Community"
              description="Have a shared vision for local food? Join us in supporting farmers, connecting communities and building a stronger regional food system."
              primaryHref="/membership"
              primaryLabel="Become a Member"
              secondaryHref="/contact"
              secondaryLabel="Contact Us"
              secondaryIcon={<ExternalLink size={14} />}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
