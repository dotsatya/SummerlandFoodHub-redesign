"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  CheckCircle2,
  FlaskConical,
  Megaphone,
  Snowflake,
  Sparkles,
  Store,
  Truck,
  Utensils,
} from "pulsoicon-react";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageBreadcrumb } from "@/components/common/PageBreadcrumb";
import { ThreePillarStrip } from "@/components/common/ThreePillarStrip";
import { EASE_ORGANIC, Reveal } from "@/components/home/MotionPrimitives";
import { SERVICES_DATA, type ServiceItem } from "./servicesData";

const SERVICE_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  "the-market": Store,
  storage: Snowflake,
  "product-development": FlaskConical,
  "commercial-kitchens": Utensils,
  distribution: Truck,
  marketing: Megaphone,
};

const COMPACT_SPECS = [
  { title: "-40°C", subtitle: "Blast Freeze", icon: Snowflake },
  { title: "15°C", subtitle: "Dry Storage", icon: Store },
  { title: "Hourly / Co-Pack", subtitle: "Flexible Access", icon: Utensils },
] as const;

function EditorialServiceRow({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const isReversed = index % 2 === 1;
  const Icon = SERVICE_ICONS[service.id] ?? Sparkles;

  return (
    <article
      id={service.id}
      className="scroll-mt-24 sm:scroll-mt-28 py-7 sm:py-10 border-b border-[#E4E0D4]/80 last:border-b-0"
    >
      <Reveal delay={0.04}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-9 lg:gap-12 items-center">
          {/* Clean Rounded Image (no card box/border) */}
          <div
            className={`lg:col-span-5 ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] border border-[#E4E0D4] shadow-[0_18px_40px_-20px_rgba(25,56,39,0.22)]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[14px] sm:rounded-[16px] border border-white/40"
              />
            </div>
          </div>

          {/* Borderless Editorial Content directly on #F8F7F2 */}
          <div
            className={`lg:col-span-7 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5A8E50]">
                <Icon size={12} />
                <span>
                  {service.number} · {service.eyebrow}
                </span>
              </span>

              {service.badge && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#193827] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#C6E59F]">
                  <Calendar size={10} />
                  <span>{service.badge}</span>
                </span>
              )}
            </div>

            <h2 className="font-serif text-[26px] sm:text-[34px] lg:text-[36px] leading-[1.12] font-semibold text-[#193827] tracking-[-0.015em]">
              {service.title}
            </h2>

            <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-[1.5] sm:leading-[1.62] text-[#4E5E52]">
              {service.summary}
            </p>

            {service.bullets && service.bullets.length > 0 && (
              <div className="mt-3.5">
                {service.bulletHeading && (
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-[#5A8E50] font-semibold mb-1.5">
                    {service.bulletHeading}
                  </p>
                )}
                <ul className="space-y-1.5">
                  {service.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[13.5px] sm:text-[14.5px] leading-snug text-[#2C3E30]"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#5A8E50]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.details && service.details.length > 0 && (
              <div className="mt-3 space-y-2">
                {service.details.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[14px] sm:text-[15px] leading-[1.6] text-[#4E5E52]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export function ServicesPage() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleServices =
    selectedId === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.id === selectedId);

  return (
    <div className="flex-1 flex flex-col bg-[#F8F7F2] text-[#193827]">
      <main className="flex-1">
        {/* 1. Compact Editorial Header */}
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
                  items={[{ label: "Home", href: "/" }, { label: "Services" }]}
                />
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_ORGANIC }}
                className="font-serif text-[28px] sm:text-[42px] lg:text-[46px] leading-[1.08] font-semibold text-[#193827] tracking-[-0.02em]"
              >
                Services Built to
                <span className="italic font-normal text-[#4E7E44]">
                  {" "}
                  Grow Local Food
                </span>
              </motion.h1>
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_ORGANIC }}
                className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.65] text-[#4E5E52]"
              >
                Licensed commercial kitchens, food science &amp; R&amp;D,
                temperature-controlled storage, Okanagan-wide distribution,
                marketing, and our Highway 97 retail market.
              </motion.p>
            </div>
            {/* Compact Spec Strip */}
            <ThreePillarStrip
              pillars={COMPACT_SPECS}
              variant="compact-3"
              className="mt-5 sm:mt-6 !px-0 !max-w-none"
            />

            {/* Filter Bar — single horizontal swipeable rail on mobile, wraps on sm+ */}
            <div className="mt-4 sm:mt-6 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1 sm:pb-0">
              <button
                type="button"
                onClick={() => setSelectedId("all")}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 sm:py-1.5 text-[12px] sm:text-[12.5px] font-medium transition-colors cursor-pointer ${
                  selectedId === "all"
                    ? "bg-[#193827] text-white"
                    : "text-[#4E5E52] hover:text-[#193827] hover:bg-[#EAF0E2]"
                }`}
              >
                All Services ({SERVICES_DATA.length})
              </button>
              {SERVICES_DATA.map((service) => {
                const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
                const active = selectedId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 sm:py-1.5 text-[12px] sm:text-[12.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#193827] text-white"
                        : "text-[#4E5E52] hover:text-[#193827] hover:bg-[#EAF0E2]"
                    }`}
                  >
                    <Icon
                      size={13}
                      className={active ? "text-[#C6E59F]" : "text-[#5A8E50]"}
                    />
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Borderless Editorial Service Rows */}
        <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 py-3 sm:py-5 lg:py-6">
          {visibleServices.map((service, index) => (
            <EditorialServiceRow
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </section>

        {/* 3. Bottom CTA Banner */}
        <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 py-7 sm:py-10 lg:py-14">
          <CtaBanner
            eyebrowIcon={<Sparkles size={12} />}
            eyebrow="Get Started"
            title="Ready to Produce, Store, or Distribute with Us?"
            description="Become a Summerland Food Hub member for hourly kitchen access, cold storage, R&D support, and FarmCraft marketing — or reach out to book a tour."
            primaryHref="/membership"
            primaryLabel="Become a Member"
            secondaryHref="/contact"
            secondaryLabel="Contact Our Team"
          />
        </section>
      </main>
    </div>
  );
}
