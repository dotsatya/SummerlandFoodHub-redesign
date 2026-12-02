"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Calendar, Search, X } from "pulsoicon-react";
import Magnet from "@/components/common ui/Magnet";
import SpotlightCard from "@/components/common ui/SpotlightCard";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { BotanicalLeafWatermark } from "@/components/home/BrandMarks";
import { EASE_ORGANIC, Reveal } from "@/components/home/MotionPrimitives";
import type { Event as HubEvent } from "@/lib/events";

function formatEventDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(parsed);
}

export function EventsPage({ events }: { events: HubEvent[] }) {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((item) => item.category)));
    return ["All", ...unique];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return events.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.excerpt.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.location.toLowerCase().includes(normalized) ||
        item.description.some((p) => p.toLowerCase().includes(normalized))
      );
    });
  }, [events, activeCategory, searchQuery]);

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1 bg-cream-paper">
        {/* 1. Compact Editorial Hero */}
        <section className="pt-22 sm:pt-28 pb-5 sm:pb-8 border-b border-[#E4E0D4] bg-cream-paper">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
            <div className="max-w-5xl">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: EASE_ORGANIC }}
                className="mb-2.5"
              >
                <PageBreadcrumb
                  items={[{ label: "Home", href: "/" }, { label: "Events" }]}
                />
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_ORGANIC }}
                className="font-serif font-semibold text-[#193827] text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.08] tracking-[-0.02em]"
              >
                Upcoming{" "}
                <span className="italic font-normal text-[#4E7E44]">
                  Events
                </span>
              </motion.h1>
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_ORGANIC }}
                className="hidden sm:block mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.65] text-[#4E5E52]"
              >
                Workshops, facility tours, and seasonal market gatherings
                connecting farmers, food makers, and neighbours across the
                Okanagan.
              </motion.p>
            </div>

            {/* Toolbar: Search Box + Category Filter Pills */}
            {events.length > 0 && (
              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    searchInputRef.current?.focus();
                  }}
                  className="flex items-center rounded-2xl border border-[#E4E0D4] bg-[#FAF9F4] focus-within:border-[#5A8E50] focus-within:bg-white p-1.5 pl-3 transition-colors sm:w-72"
                >
                  <button
                    type="submit"
                    aria-label="Search events"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E2] text-[#2B5836] hover:bg-[#193827] hover:text-white transition-colors cursor-pointer"
                  >
                    <Search size={15} strokeWidth={2} />
                  </button>
                  <label htmlFor="events-search" className="sr-only">
                    Search events
                  </label>
                  <input
                    ref={searchInputRef}
                    id="events-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events..."
                    className="w-full min-w-0 bg-transparent px-2.5 text-[13.5px] text-[#193827] placeholder:text-[#5E6D61] outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#526256] hover:bg-[#E9EFE1] hover:text-[#193827] transition-colors cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </form>

                <div
                  role="group"
                  aria-label="Filter events by category"
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E4E0D4] bg-[#FAF9F4] p-1.5 w-full sm:w-fit"
                >
                  {categories.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 text-[12px] sm:text-[13px] font-medium transition-all cursor-pointer ${
                          active
                            ? "bg-[#193827] text-white shadow-xs"
                            : "text-[#4E5E52] hover:text-[#193827] hover:bg-white/70"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 2. Events Content */}
        <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 py-5 sm:py-8 lg:py-12">
          {/* Empty Calendar Notice When No Events Are Published Yet */}
          {events.length === 0 && (
            <Reveal delay={0.08} className="mt-8">
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(90, 142, 80, 0.14)"
                intensity={0.25}
                borderGlow={0.5}
                className="!rounded-[26px] !p-8 sm:!p-10 !bg-[#FAF9F4] !border !border-[#E4E0D4] !shadow-[0_12px_32px_rgba(25,56,39,0.05)]"
              >
                <div className="max-w-2xl">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E2] text-[#2B5836]">
                    <Calendar size={21} strokeWidth={1.75} />
                  </div>
                  <h2 className="mt-4 font-serif text-[28px] sm:text-[32px] font-semibold text-[#193827] leading-tight">
                    Seasonal workshops &amp; market days are coming soon.
                  </h2>
                  <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#4E5E52]">
                    We are confirming dates for upcoming FarmCraft facility
                    tours, harvest gatherings, and Meet the Farmers market days
                    at 15815 Hwy 97. Read the latest stories in Recent News or
                    sign up to volunteer when schedules open.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    <Magnet padding={28} magnetStrength={3.5} maxOffset={5}>
                      <Link
                        href="/news"
                        className="inline-flex items-center gap-2 rounded-full bg-[#193827] hover:bg-[#234D36] text-white text-[14px] font-medium px-6 py-2.5 shadow-[0_8px_20px_rgba(25,56,39,0.18)] transition-colors group"
                      >
                        <span>Read Recent News</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </Magnet>
                    <Link
                      href="/contact?topic=volunteer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8D3C4] bg-white hover:bg-[#F3F1E8] px-5 py-2.5 text-[14px] font-medium text-[#193827] transition-colors"
                    >
                      <span>Volunteer for Events</span>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Empty State When Search/Filter Matches Nothing */}
          {events.length > 0 && filteredEvents.length === 0 && (
            <div className="mt-8 rounded-[24px] border border-[#E4E0D4] bg-[#FAF9F4] p-8 text-center">
              <p className="font-serif text-[22px] font-semibold text-[#193827]">
                No matching events found
              </p>
              <p className="mt-1.5 text-[14.5px] text-[#4E5E52]">
                No published events matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#193827] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#234D36] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Events Grid */}
          {filteredEvents.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {filteredEvents.map((item, idx) => (
                <Reveal key={item.id} delay={0.07 * idx} className="h-full">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(90, 142, 80, 0.16)"
                    intensity={0.28}
                    borderGlow={0.55}
                    className="!rounded-[16px] md:!rounded-[24px] !p-0 !bg-[#FAF9F4] hover:!bg-white !border !border-[#E4E0D4] hover:!border-[#BFD0B2] !shadow-[0_10px_28px_rgba(25,56,39,0.04)] hover:!shadow-[0_16px_36px_rgba(25,56,39,0.09)] transition-all duration-200 h-full overflow-hidden flex flex-row md:flex-col"
                  >
                    <Link
                      href={`/events/${item.slug}`}
                      className="relative w-[98px] sm:w-[144px] shrink-0 self-stretch min-h-[104px] md:min-h-0 md:h-44 md:w-full overflow-hidden block group"
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 144px, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#12291C]/20 via-transparent to-transparent" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 md:inset-3 rounded-[10px] md:rounded-[14px] border border-white/40"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between p-2.5 sm:p-3.5 md:p-6">
                      <div>
                        <div className="flex items-center gap-1.5 md:gap-2 text-[10px] sm:text-[11px] md:text-[12px] text-[#526256] whitespace-nowrap overflow-hidden">
                          <span className="rounded-full bg-[#EAF0E2] px-2 py-0.5 md:px-2.5 font-medium text-[#2B5836] truncate">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <Calendar
                              size={10}
                              className="text-[#5A8E50] md:w-3 md:h-3"
                            />
                            {formatEventDate(item.date)}
                          </span>
                        </div>

                        <h2 className="mt-1 md:mt-3 font-serif text-[14.5px] sm:text-[17px] md:text-[21px] leading-snug font-semibold text-[#193827] line-clamp-2">
                          <Link
                            href={`/events/${item.slug}`}
                            className="hover:text-[#3A6B40] transition-colors"
                          >
                            {item.title}
                          </Link>
                        </h2>

                        <p className="mt-0.5 md:mt-2 text-[11.5px] sm:text-[13px] md:text-[14.5px] leading-[1.4] md:leading-[1.6] text-[#4E5E52] line-clamp-1 sm:line-clamp-2 md:line-clamp-none">
                          {item.excerpt}
                        </p>
                      </div>

                      <div className="mt-2 pt-1.5 md:mt-5 md:pt-4 border-t border-[#E4E0D4] flex items-center justify-between gap-2 md:gap-3">
                        <Link
                          href={`/events/${item.slug}`}
                          className="inline-flex items-center gap-1 text-[11.5px] md:text-[13.5px] font-semibold text-[#193827] hover:text-[#3A6B40] transition-colors group"
                        >
                          <span>Event details</span>
                          <ArrowRight
                            size={12}
                            className="text-[#5A8E50] md:w-[14px] md:h-[14px] transition-transform duration-200 group-hover:translate-x-1"
                          />
                        </Link>
                        <span className="text-[10.5px] md:text-[12px] text-[#526256] shrink-0">
                          {item.startTime}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          )}

          {/* Host / Community Gathering CTA Banner */}
          <Reveal delay={0.12} className="mt-7 sm:mt-12">
            <div className="relative overflow-hidden rounded-[20px] sm:rounded-[28px] bg-[#193827] text-white px-5 py-5 sm:px-10 sm:py-10 shadow-[0_18px_46px_-22px_rgba(18,41,28,0.45)]">
              <BotanicalLeafWatermark className="hidden md:block absolute -right-8 -bottom-10 w-44 h-56 rotate-12 opacity-40 pointer-events-none select-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
                <div className="max-w-xl">
                  <h2 className="font-serif text-[21px] sm:text-[32px] leading-tight font-semibold text-white">
                    Interested in hosting a workshop or market gathering?
                  </h2>
                  <p className="mt-1.5 sm:mt-2 text-[13px] sm:text-[15px] leading-snug sm:leading-relaxed text-[#DCE6DA]">
                    Connect with the Summerland Food Hub to partner on community
                    dinners, tasting sessions, or grower education days.
                  </p>
                </div>

                <div className="flex flex-nowrap items-center gap-2 sm:gap-3 shrink-0">
                  <Link
                    href="/membership"
                    className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#A3C962] hover:bg-[#B2D674] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-semibold text-[#12291C] transition-colors whitespace-nowrap"
                  >
                    Become a Member
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[13.5px] font-medium text-white transition-colors whitespace-nowrap"
                  >
                    <span>Contact Us</span>
                    <ArrowRight size={13} className="sm:w-[14px] sm:h-[14px]" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}
