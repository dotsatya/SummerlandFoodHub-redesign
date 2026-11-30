"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import { BotanicalLeafWatermark } from "@/components/home/BrandMarks";
import { Reveal } from "@/components/home/MotionPrimitives";

export function CtaBanner({
  eyebrowIcon,
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  primaryIcon,
  secondaryHref,
  secondaryLabel,
  secondaryIcon,
  delay = 0.1,
}: {
  eyebrowIcon?: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  primaryIcon?: React.ReactNode;
  secondaryHref: string;
  secondaryLabel: string;
  secondaryIcon?: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="relative overflow-hidden rounded-[20px] sm:rounded-[28px] bg-[#193827] text-white px-5 py-5 sm:px-10 sm:py-10 shadow-[0_18px_46px_-22px_rgba(18,41,28,0.45)]">
        <BotanicalLeafWatermark className="hidden md:block absolute -right-8 -bottom-10 w-44 h-56 rotate-12 opacity-40 pointer-events-none select-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#C6E59F]">
              {eyebrowIcon}
              <span>{eyebrow}</span>
            </div>
            <h2 className="mt-1.5 sm:mt-2 font-serif text-[21px] sm:text-[32px] lg:text-[34px] leading-tight font-semibold text-white">
              {title}
            </h2>
            <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] leading-snug sm:leading-relaxed text-[#DCE6DA]">
              {description}
            </p>
          </div>

          <div className="flex flex-nowrap items-center gap-2 sm:gap-3 shrink-0">
            <Magnet padding={28} magnetStrength={3.5} maxOffset={5}>
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#A3C962] hover:bg-[#B2D674] px-3.5 py-2 sm:px-6 sm:py-3 text-[12px] sm:text-[14px] font-semibold text-[#12291C] transition-colors whitespace-nowrap"
              >
                <span>{primaryLabel}</span>
                {primaryIcon ?? <ArrowRight size={14} className="sm:w-[15px] sm:h-[15px]" />}
              </Link>
            </Magnet>
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 px-3.5 py-2 sm:px-5 sm:py-3 text-[12px] sm:text-[14px] font-medium text-white transition-colors whitespace-nowrap"
            >
              <span>{secondaryLabel}</span>
              {secondaryIcon}
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
