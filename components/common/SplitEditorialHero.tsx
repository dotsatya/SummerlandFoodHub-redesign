"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_ORGANIC } from "@/components/home/MotionPrimitives";
import { ThreePillarStrip, type PillarItem } from "./ThreePillarStrip";

export function SplitEditorialHero({
  eyebrow,
  title,
  titleAccent,
  titleClassName = "font-serif font-semibold text-[#193827] text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.08] tracking-[-0.02em]",
  subtitle,
  primaryAction,
  secondaryAction,
  pillars,
  pillarVariant = "compact-3",
}: {
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  circularText?: string;
  circularIcon?: React.ReactNode;
  eyebrow: React.ReactNode;
  title: string;
  titleAccent?: string;
  titleClassName?: string;
  subtitle: string;
  primaryAction?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  pillars?: readonly PillarItem[];
  pillarVariant?: "compact-3" | "grid-2-3";
  minHeightClassName?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-cream-paper pt-22 sm:pt-28 pb-5 sm:pb-8 border-b border-[#E4E0D4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="max-w-5xl">
          {/* 1. Breadcrumb / Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: EASE_ORGANIC }}
            className="mb-2.5"
          >
            {eyebrow}
          </motion.div>

          {/* 2. Title */}
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_ORGANIC }}
            className={titleClassName}
          >
            {title}
            {titleAccent && (
              <span className="italic font-normal text-[#4E7E44]">
                {" "}
                {titleAccent}
              </span>
            )}
          </motion.h1>

          {/* 3. Description */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_ORGANIC }}
            className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.65] text-[#4E5E52]"
          >
            {subtitle}
          </motion.p>

          {/* 4. Optional Action Buttons */}
          {(primaryAction || secondaryAction) && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE_ORGANIC }}
              className="mt-4 sm:mt-5 flex flex-nowrap sm:flex-wrap items-center gap-2.5 sm:gap-5"
            >
              {primaryAction}
              {secondaryAction}
            </motion.div>
          )}
        </div>

        {/* 5. Optional Pillars */}
        {pillars && pillars.length > 0 && (
          <ThreePillarStrip
            pillars={pillars}
            variant={pillarVariant}
            className="mt-5 sm:mt-6 !px-0 !max-w-none"
          />
        )}
      </div>
    </section>
  );
}
