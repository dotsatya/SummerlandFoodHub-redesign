"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft } from "pulsoicon-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageBreadcrumb({
  items,
  className = "",
}: {
  items: readonly BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`inline-flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.14em] uppercase ${className}`}
    >
      <ChevronLeft size={12} className="text-[#5A8E50] shrink-0" />
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-[#75A761]/70">
                /
              </span>
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-[#4B5B4E] hover:text-[#193827] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[#5A8E50]">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
