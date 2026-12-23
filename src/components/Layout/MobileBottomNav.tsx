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
