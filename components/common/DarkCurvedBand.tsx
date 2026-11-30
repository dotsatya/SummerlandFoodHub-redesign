"use client";

import React from "react";
import { BotanicalLeafWatermark } from "@/components/home/BrandMarks";

export function DarkCurvedBand({
  children,
  className = "",
  containerClassName = "max-w-[1320px] py-8 sm:py-12 lg:py-14",
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      className={`relative bg-[#173424] text-white overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-8 block text-[#F8F7F2]"
        aria-hidden="true"
      >
        <path
          d="M0,0 L1440,0 L1440,22 C1120,56 760,0 420,28 C210,45 90,34 0,18 Z"
          fill="currentColor"
        />
      </svg>

      <BotanicalLeafWatermark className="hidden md:block absolute -left-8 top-8 w-44 h-56 -rotate-12 opacity-40 pointer-events-none select-none" />
      <BotanicalLeafWatermark className="hidden md:block absolute -right-6 bottom-8 w-44 h-56 rotate-12 opacity-40 pointer-events-none select-none" />

      <div
        className={`relative z-10 mx-auto px-4 sm:px-8 lg:px-10 ${containerClassName}`}
      >
        {children}
      </div>

      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className="w-full h-5 sm:h-8 block text-[#F8F7F2]"
        aria-hidden="true"
      >
        <path
          d="M0,28 C340,-4 680,52 1040,18 C1220,2 1340,16 1440,30 L1440,54 L0,54 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
