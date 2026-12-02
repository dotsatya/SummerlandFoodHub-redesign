"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { EASE_ORGANIC } from "@/components/home/MotionPrimitives";

export interface PillarItem {
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
  title: string;
  subtitle?: string;
}

export function ThreePillarStrip({
  pillars,
  variant = "compact-3",
  headingAs: HeadingTag = "h2",
  className = "mt-1 lg:-mt-10",
}: {
  pillars: readonly PillarItem[];
  variant?: "compact-3" | "grid-2-3";
  headingAs?: "h2" | "h3";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`hidden sm:block relative z-20 mx-auto max-w-[1160px] px-4 sm:px-8 lg:px-10 ${className}`}
    >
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
          {variant === "compact-3" ? (
            <div className="grid grid-cols-3 divide-x divide-[#E4E0D4]">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    data-icon-trigger
                    className="flex flex-col md:flex-row items-center md:justify-center text-center md:text-left gap-1.5 sm:gap-2.5 md:gap-3.5 px-2 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-5 hover:bg-[#F3F0E6]/65 transition-colors cursor-default group"
                  >
                    <div className="flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#EAF0E2] text-[#2B5836] shrink-0 group-hover:bg-[#DCE7CE] transition-colors">
                      <Icon
                        size={17}
                        strokeWidth={1.75}
                        className="sm:w-[22px] sm:h-[22px]"
                      />
                    </div>
                    <div className="min-w-0">
                      <HeadingTag className="font-serif text-[12.5px] sm:text-[17px] md:text-[18px] font-semibold text-[#193827] leading-tight">
                        {pillar.title}
                      </HeadingTag>
                      {pillar.subtitle && (
                        <p className="hidden sm:block text-[12.5px] md:text-[13px] leading-snug text-[#526256] mt-0.5">
                          {pillar.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E0D4]">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    data-icon-trigger
                    className={`flex items-center md:items-start gap-2.5 sm:gap-4 px-3 sm:px-6 py-2.5 sm:py-5 hover:bg-[#F3F0E6]/65 transition-colors cursor-default group ${
                      idx === 2 ? "col-span-2 md:col-span-1" : ""
                    }`}
                  >
                    <div className="flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#EAF0E2] text-[#2B5836] shrink-0 group-hover:bg-[#DCE7CE] transition-colors">
                      <Icon
                        size={18}
                        strokeWidth={1.75}
                        className="sm:w-[22px] sm:h-[22px]"
                      />
                    </div>
                    <div className="min-w-0">
                      <HeadingTag className="font-serif text-[14px] sm:text-[18px] font-semibold text-[#193827] leading-tight">
                        {pillar.title}
                      </HeadingTag>
                      {pillar.subtitle && (
                        <p className="text-[11px] sm:text-[13px] leading-snug text-[#526256] mt-0.5 sm:mt-1">
                          {pillar.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SpotlightCard>
      </motion.div>
    </div>
  );
}
