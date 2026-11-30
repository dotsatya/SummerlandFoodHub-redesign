"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Sprout,
} from "pulsoicon-react";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { SplitEditorialHero } from "@/components/common/SplitEditorialHero";
import { Reveal } from "@/components/home/MotionPrimitives";

const TEAM_MEMBERS = [
  {
    name: "Thomas",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/40.png",
  },
  {
    name: "Celina",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/35.png",
  },
  {
    name: "Lily",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/39.png",
  },
  {
    name: "Garett",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/44.png",
  },
  {
    name: "Sean",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/45.png",
  },
  {
    name: "Cordi",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/43.png",
  },
  {
    name: "Jeffrey",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/37.png",
  },
  {
    name: "Jefferson",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/36.png",
  },
  {
    name: "Michelle",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/41.png",
  },
  {
    name: "Megan",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/47.png",
  },
  {
    name: "Michou",
    image:
      "https://summerlandfoodhub.ca/wp-content/uploads/2026/06/Michou-HeadShot-Final.png",
  },
  {
    name: "Lisa",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/49.png",
  },
  {
    name: "Magda",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/48.png",
  },
  {
    name: "Zion",
    image: "https://summerlandfoodhub.ca/wp-content/uploads/2026/04/38.png",
  },
] as const;

export function TeamView() {
  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Compact Editorial Hero */}
        <SplitEditorialHero
          eyebrow={
            <PageBreadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Our Team" },
              ]}
            />
          }
          title="Meet The"
          titleAccent="Team"
          subtitle="The passionate growers, educators, and community builders behind the Summerland Food Hub — working together to strengthen our regional food system."
        />

        {/* 2. Team Grid */}
        <section className="bg-cream-paper py-7 sm:py-10 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {TEAM_MEMBERS.map((member, idx) => (
                <Reveal key={member.name} delay={0.04 * idx} className="group h-full">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(90, 142, 80, 0.16)"
                    intensity={0.28}
                    borderGlow={0.55}
                    className="!rounded-[18px] sm:!rounded-[26px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.05)] hover:!shadow-[0_18px_38px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={member.image}
                        alt={`${member.name} — Summerland Food Hub team member`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/18 via-transparent to-transparent" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[12px] sm:rounded-[14px] border border-white/40"
                      />
                    </div>

                    <div className="p-3.5 sm:px-5 sm:py-4 text-left">
                      <h3 className="font-serif text-[16px] sm:text-[19px] font-semibold text-[#193827] leading-snug">
                        {member.name}
                      </h3>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CTA Banner */}
        <section className="bg-cream-paper pb-10 sm:pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <CtaBanner
              eyebrowIcon={<Heart size={14} />}
              eyebrow="Join Our Community"
              title="Want to be part of the team?"
              description="We're always looking for passionate volunteers, farm hands, and community supporters who believe in local food systems."
              primaryHref="/contact?topic=volunteer"
              primaryLabel="Volunteer"
              primaryIcon={<Sprout size={15} />}
              secondaryHref="/membership"
              secondaryLabel="Become a Member"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
