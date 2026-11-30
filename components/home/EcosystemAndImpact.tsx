"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "pulsoicon-react";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import {
  BotanicalLeafWatermark,
  FarmCraftEmblem,
  LocalMotiveEmblem,
  OkanaganCentreEmblem,
} from "./BrandMarks";
import { AnimatedStatNumber, Reveal } from "./MotionPrimitives";

export function EcosystemAndImpact({
  onOpenStory,
}: {
  onOpenStory: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Our Ecosystem Sage Container */}
      <section id="ecosystem" className="py-4 sm:py-6 lg:py-12 bg-cream-paper">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-[#EBF0E1] border border-[#DCE4CE] px-4 py-4 sm:px-6 sm:py-5 lg:px-10 lg:py-10 shadow-[0_10px_30px_rgba(25,56,39,0.04)]">
              {/* Right Botanical Leaf Accents */}
              <BotanicalLeafWatermark className="hidden md:block absolute -right-6 -bottom-10 w-44 h-60 rotate-12 pointer-events-none select-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-6 items-center">
                {/* Left Intro — inline Discover More on tablet so there's zero blank space */}
                <div className="lg:col-span-3 flex flex-col sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start gap-2 sm:gap-4 lg:gap-0">
                  <div>
                    <h2 className="font-serif text-[22px] sm:text-[26px] lg:text-[34px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
                      Our Ecosystem
                    </h2>
                    <p className="mt-1 sm:mt-1.5 lg:mt-3 text-[13px] sm:text-[14px] lg:text-[15.5px] leading-[1.45] lg:leading-[1.62] text-[#4E5E52]">
                      Innovating together for a stronger food system.
                    </p>
                  </div>
                  <a
                    href="#impact"
                    className="inline-flex items-center gap-1.5 sm:gap-2 text-[13px] sm:text-[13.5px] lg:text-[14px] font-semibold text-[#193827] hover:text-[#3A6B40] transition-colors shrink-0 lg:mt-4 group"
                  >
                    <span>Discover More</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={2}
                      className="sm:w-[15px] sm:h-[15px] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>

                {/* Right 3 Partners — compact horizontal cards on phone/tablet, centered vertical on desktop */}
                <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <SpotlightCard
                      theme="light"
                      spotlightColor="rgba(90, 142, 80, 0.18)"
                      intensity={0.3}
                      borderGlow={0.55}
                      className="!rounded-xl sm:!rounded-2xl !p-3 sm:!p-3.5 lg:!p-6 !bg-[#F8FAF3]/85 !border !border-[#D3DEC3] !shadow-none h-full flex flex-row lg:flex-col items-center text-left lg:text-center lg:justify-center gap-2.5 sm:gap-3 lg:gap-0"
                    >
                      <FarmCraftEmblem className="w-8 h-8 sm:w-9 sm:h-9 lg:w-12 lg:h-12 shrink-0 lg:mb-3" />
                      <div className="min-w-0">
                        <h3 className="font-serif text-[13.5px] sm:text-[15px] lg:text-[18px] leading-tight font-semibold text-[#193827]">
                          FarmCraft
                        </h3>
                        <p className="font-mono text-[9.5px] sm:text-[10px] lg:text-[11px] tracking-wide uppercase text-[#526256] mt-0.5 lg:mt-1 leading-tight">
                          Agri-Food Innovation
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>

                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25 }}
                  >
                    <SpotlightCard
                      theme="light"
                      spotlightColor="rgba(90, 142, 80, 0.18)"
                      intensity={0.3}
                      borderGlow={0.55}
                      className="!rounded-xl sm:!rounded-2xl !p-3 sm:!p-3.5 lg:!p-6 !bg-[#F8FAF3]/85 !border !border-[#D3DEC3] !shadow-none h-full flex flex-row lg:flex-col items-center text-left lg:text-center lg:justify-center gap-2.5 sm:gap-3 lg:gap-0"
                    >
                      <LocalMotiveEmblem className="w-8 h-8 sm:w-9 sm:h-9 lg:w-12 lg:h-12 shrink-0 lg:mb-3" />
                      <div className="min-w-0">
                        <h3 className="font-serif text-[13.5px] sm:text-[15px] lg:text-[18px] leading-tight font-semibold text-[#193827]">
                          LocalMotive
                        </h3>
                        <p className="font-mono text-[9.5px] sm:text-[10px] lg:text-[11px] tracking-wide uppercase text-[#526256] mt-0.5 lg:mt-1 leading-tight">
                          Farmers Network
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>

                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.25 }}
                    className="col-span-2 sm:col-span-1"
                  >
                    <SpotlightCard
                      theme="light"
                      spotlightColor="rgba(90, 142, 80, 0.18)"
                      intensity={0.3}
                      borderGlow={0.55}
                      className="!rounded-xl sm:!rounded-2xl !p-3 sm:!p-3.5 lg:!p-6 !bg-[#F8FAF3]/85 !border !border-[#D3DEC3] !shadow-none h-full flex flex-row lg:flex-col items-center text-left lg:text-center lg:justify-center gap-2.5 sm:gap-3 lg:gap-0"
                    >
                      <OkanaganCentreEmblem className="w-8 h-8 sm:w-9 sm:h-9 lg:w-12 lg:h-12 shrink-0 lg:mb-3" />
                      <div className="min-w-0">
                        <h3 className="font-serif text-[13.5px] sm:text-[14.5px] lg:text-[18px] leading-tight font-semibold text-[#193827] lg:max-w-[220px]">
                          Okanagan Food &amp; Innovation Centre
                        </h3>
                        <p className="font-mono text-[9.5px] sm:text-[10px] lg:text-[11px] tracking-wide uppercase text-[#526256] mt-0.5 lg:mt-1 leading-tight">
                          Regional Partner
                        </p>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why It's Important Dark Evergreen Impact Banner */}
      <section
        id="impact"
        className="relative py-2 sm:py-4 lg:py-8 bg-cream-paper overflow-hidden"
      >
        <div className="relative bg-[#173424] text-white overflow-hidden">
          <div className="mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left Dark Stats Panel */}
            <div className="relative z-10 md:col-span-6 lg:col-span-5 px-4 sm:px-8 md:px-7 lg:px-10 py-7 sm:py-10 md:py-12 lg:py-20 flex flex-col justify-center">
              <Reveal>
                <div className="flex items-center gap-3.5 mb-4 sm:mb-5">
                  <span className="font-serif text-[17px] sm:text-[21px] font-normal sm:font-medium text-[#EBF0E1]">
                    Why It&rsquo;s Important
                  </span>
                  <span className="h-[1px] w-16 sm:w-20 bg-[#84B374]/55" />
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="font-serif text-[44px] sm:text-[68px] font-medium sm:font-bold leading-none tracking-tight text-white shrink-0">
                    <AnimatedStatNumber target={35} suffix="%" />
                  </div>
                  <div className="border-l border-white/25 pl-4 sm:pl-5 text-[15px] sm:text-[20px] leading-[1.3] font-normal sm:font-medium text-[#EFF4EA] max-w-[210px]">
                    of local food stays in our region
                  </div>
                </div>

                <p className="mt-4 sm:mt-6 text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.62] text-[#D7E2D5] max-w-[390px]">
                  The Food Hub helps reduce food waste, support local farmers
                  and build a resilient food system.
                </p>

                {/* Crisp Field-Note Metrics Strip */}
                <div className="mt-6 sm:mt-7 grid grid-cols-2 gap-4 pt-5 sm:pt-6 border-t border-white/15 max-w-[360px]">
                  <div>
                    <div className="font-serif text-[24px] sm:text-[26px] font-medium sm:font-semibold text-[#CFE4C5] leading-none">
                      <AnimatedStatNumber target={4} suffix="" />
                    </div>
                    <div className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[#B8CBB5] mt-1.5">
                      Core Services Under One Roof
                    </div>
                  </div>
                  <div>
                    <div className="font-serif text-[24px] sm:text-[26px] font-medium sm:font-semibold text-[#CFE4C5] leading-none">
                      15815
                    </div>
                    <div className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[#B8CBB5] mt-1.5">
                      Hwy 97 &middot; Summerland
                    </div>
                  </div>
                </div>

                <div className="mt-6 sm:mt-7">
                  <button
                    type="button"
                    onClick={onOpenStory}
                    className="inline-flex items-center gap-2.5 text-[14px] sm:text-[14.5px] font-medium sm:font-semibold text-white hover:text-[#A4D196] transition-colors cursor-pointer group"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      size={16}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right Okanagan Lake & Vineyard Photography with Organic Curved Seam */}
            <div className="relative md:col-span-6 lg:col-span-7 min-h-[220px] sm:min-h-[300px] md:min-h-full lg:min-h-[440px]">
              <Image
                src="/images/home/okanagan-landscape.jpg"
                alt="Sunlit vineyard rows overlooking Okanagan Lake in Summerland, BC"
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover object-center"
              />
              {/* Soft edge vignette */}
              <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#173424]/45 via-transparent to-transparent" />

              {/* Sweeping Organic Dark Evergreen Mask on Tablet & Desktop */}
              <svg
                viewBox="0 0 220 500"
                preserveAspectRatio="none"
                className="hidden md:block absolute inset-y-0 -left-1 h-full w-[120px] lg:w-[160px] xl:w-[210px] pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M0 0H145C88 95 45 205 68 320C84 400 32 458 0 500H0V0Z"
                  fill="#173424"
                />
              </svg>

              {/* Soft Top Curve on Mobile */}
              <div className="md:hidden absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#173424] to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
