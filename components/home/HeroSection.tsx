"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Heart,
  Lightbulb,
  MapPin,
  Play,
  Sprout,
} from "pulsoicon-react";
import BlurText from "@/components/common ui/BlurText";
import CircularText from "@/components/common ui/CircularText";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { PILLARS } from "./hubData";
import { EASE_ORGANIC } from "./MotionPrimitives";

const PILLAR_ICONS = {
  grow: Sprout,
  nurture: Heart,
  innovate: Lightbulb,
};

export function HeroSection({ onWatchStory }: { onWatchStory: () => void }) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative bg-[#F8F7F2] pt-20 lg:pt-0">
      {/* Main Hero Canvas */}
      <div className="relative overflow-hidden lg:min-h-[660px] xl:min-h-[700px] flex items-center">
        {/* Right-side Photography with organic sweeping S-curve transition */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] xl:w-[60%]">
          <div className="relative w-full h-full">
            <Image
              src="/images/home/hero-market.jpg"
              alt="Inside the Summerland Food Hub indoor local market with wooden produce crates and shoppers"
              fill
              priority
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-center"
            />
            {/* Warm subtle top & left tone harmonization */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F7F2]/38 via-transparent to-black/15" />

            {/* Mindora-inspired frosted inner frame border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-24 right-8 bottom-20 left-32 rounded-[26px] border border-white/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
            />

            {/* Halden Stories-inspired rotating field-note seal */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EASE_ORGANIC }}
              className="hidden xl:flex absolute right-14 bottom-24 z-10 items-center justify-center rounded-full bg-[#F8F7F2]/88 backdrop-blur-md p-1.5 shadow-[0_14px_34px_rgba(18,41,28,0.22)] border border-white/70"
            >
              <CircularText
                text="SUMMERLAND FOOD HUB · OKANAGAN · "
                size={112}
                fontSize={9}
                fontWeight={600}
                letterSpacing={0.04}
                color="#193827"
                spinDuration={20}
                onHover="slowDown"
                ring
                ringColor="rgba(25,56,39,0.2)"
                className="font-mono tracking-wider"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#193827] text-[#F8F7F2]">
                  <Sprout size={15} strokeWidth={1.8} />
                </span>
              </CircularText>
            </motion.div>
          </div>

          {/* Sweeping Organic Cream Curve Mask on the left edge of the photo */}
          <svg
            viewBox="0 0 260 800"
            preserveAspectRatio="none"
            className="absolute inset-y-0 -left-1 h-full w-[220px] xl:w-[270px] pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M0 0H185C120 155 68 310 92 475C110 600 45 710 0 800H0V0Z"
              fill="#F8F7F2"
            />
            <path
              d="M185 0C120 155 68 310 92 475C110 600 45 710 0 800"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="4"
              fill="none"
            />
          </svg>
        </div>

        {/* Left Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-4 sm:pt-6 pb-3 sm:pb-5 lg:pt-32 lg:pb-28">
          <div className="max-w-[550px]">
            {/* Field-note coordinates & Eyebrow (Halden Stories editorial cue) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_ORGANIC }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#4B5B4E]">
                <MapPin size={11} className="text-[#5A8E50] sm:w-3 sm:h-3" />
                49°36&prime;N · 119°40&prime;W &mdash; Okanagan Valley
              </span>
              <span className="h-[1.5px] w-8 sm:w-12 bg-[#75A761]/65 rounded-full" />
            </motion.div>

            {/* Headline with BlurText soft-focus reveal (Mindora cue) */}
            <BlurText
              as="h1"
              text="Summerland Food Hub"
              trigger="load"
              effect="focus"
              animateBy="words"
              delay={95}
              stepDuration={0.46}
              blur={8}
              className="font-serif font-semibold text-[#193827] text-[32px] sm:text-[56px] xl:text-[68px] leading-[1.02] tracking-[-0.02em]"
            />

            {/* Sub-headline with organic sage brush underline */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE_ORGANIC }}
              className="mt-2 sm:mt-4 font-serif text-[19px] sm:text-[29px] leading-tight sm:leading-snug text-[#193827] font-medium"
            >
              Eat. Drink. Make.{" "}
              <span className="relative inline-block italic text-[#5A8E50] font-semibold pr-1">
                Here.
                <svg
                  viewBox="0 0 110 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-2.5 overflow-visible"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M2 8.5C28 3.2 76 2.5 106 6.5"
                    stroke="#75A761"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={
                      prefersReduced ? { pathLength: 1 } : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.48,
                      ease: EASE_ORGANIC,
                    }}
                  />
                </svg>
              </span>
            </motion.p>

            {/* Supporting copy */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_ORGANIC }}
              className="mt-3 sm:mt-5 text-[14px] sm:text-[17px] leading-[1.45] sm:leading-[1.6] text-[#4E5E52] max-w-[430px]"
            >
              A vibrant destination for local food, agriculture and community in
              Summerland &mdash; connecting growers, makers, and neighbours.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE_ORGANIC }}
              className="mt-5 sm:mt-7 flex flex-nowrap items-center gap-2.5 sm:gap-5"
            >
              <Magnet padding={48} magnetStrength={3.5} maxOffset={8}>
                <a
                  href="#offer"
                  className="inline-flex items-center gap-1.5 sm:gap-2.5 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[13px] sm:text-[14.5px] font-medium px-4 py-2.5 sm:px-6 sm:py-3.5 shadow-[0_10px_24px_rgba(25,56,39,0.22)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group"
                >
                  <span>Explore the Hub</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    className="sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </Magnet>

              <button
                type="button"
                onClick={onWatchStory}
                className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-[#D8D3C4] bg-white/85 hover:bg-white hover:border-[#5A8E50] pl-2 pr-4 py-1.5 sm:pl-2.5 sm:pr-5 sm:py-2 text-[13px] sm:text-[14.5px] font-medium text-[#193827] shadow-xs transition-all duration-200 cursor-pointer whitespace-nowrap group"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D8D3C4] bg-[#F8F7F2] group-hover:border-[#5A8E50] group-hover:bg-[#E9EFE1] transition-colors shrink-0">
                  <Play
                    size={12}
                    className="text-[#193827] translate-x-[1px] sm:w-[13px] sm:h-[13px]"
                  />
                </span>
                <span>Watch Our Story</span>
              </button>
            </motion.div>
          </div>

          {/* Mobile / Tablet Hero Image */}
          <div className="mt-5 lg:hidden relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-[0_14px_30px_rgba(25,56,39,0.12)] border border-[#E4E0D4]">
            <Image
              src="/images/home/hero-market.jpg"
              alt="Inside the Summerland Food Hub indoor local market"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/40"
            />
          </div>
        </div>
      </div>

      {/* Overlapping 3-Pillar Floating Bar with SpotlightCard luminescence */}
      <div className="hidden sm:block relative z-20 mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-10 mt-1 lg:-mt-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: EASE_ORGANIC }}
        >
          <SpotlightCard
            theme="light"
            spotlightColor="rgba(90, 142, 80, 0.16)"
            intensity={0.28}
            borderGlow={0.45}
            spotlightSize={320}
            className="!rounded-2xl !p-0 !bg-[#FAF8F2]/96 backdrop-blur-sm !border !border-[#E4E0D4] !shadow-[0_14px_34px_rgba(25,56,39,0.08)]"
          >
            <div className="grid grid-cols-3 divide-x divide-[#E4E0D4]">
              {PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <div
                    key={pillar.id}
                    data-icon-trigger
                    className="flex flex-col md:flex-row items-center md:justify-center text-center md:text-left gap-1.5 sm:gap-2.5 md:gap-3.5 px-2 sm:px-4 md:px-6 py-2.5 sm:py-3.5 md:py-5 hover:bg-[#F3F0E6]/65 transition-colors cursor-default group"
                  >
                    <div className="flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#EAF0E2] text-[#2B5836] shrink-0 group-hover:bg-[#DCE7CE] transition-colors">
                      <Icon
                        size={18}
                        strokeWidth={1.75}
                        className="sm:w-[22px] sm:h-[22px]"
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-serif text-[14px] sm:text-[18px] font-semibold text-[#193827] leading-tight">
                        {pillar.title}
                      </h2>
                      <p className="hidden md:block text-[11px] sm:text-[13px] leading-tight text-[#526256] mt-0.5">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
