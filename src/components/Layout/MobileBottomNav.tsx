"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Newspaper, HeartHandshake, GraduationCap, Sprout } from "lucide-react";

const navItems = [
  {
    label: "নিউজ",
    href: "/",
    icon: Newspaper,
    match: (path: string) =>
      path === "/" ||
      path.startsWith("/article") ||
      path.startsWith("/category") ||
      path.startsWith("/archive") ||
      path.startsWith("/location"),
  },
  {
    label: "ফাউন্ডেশন",
    href: "/manarah-foundation",
    icon: HeartHandshake,
    match: (path: string) =>
      path.startsWith("/manarah-foundation") || path.startsWith("/donate"),
  },
  {
    label: "একাডেমি",
    href: "/manarah-academy",
    icon: GraduationCap,
    match: (path: string) => path.startsWith("/manarah-academy"),
  },
  {
    label: "এগ্রো",
    href: "/manarah-agro",
    icon: Sprout,
    match: (path: string) => path.startsWith("/manarah-agro"),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname() || "/";

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[var(--bg-card)]/95 backdrop-blur-md border-t border-[var(--border-color)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-4 h-14 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                isActive
                  ? "text-[var(--accent-color)] bg-[var(--bg-input)]/60 border-t-2 border-[var(--accent-color)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.4 : 2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
