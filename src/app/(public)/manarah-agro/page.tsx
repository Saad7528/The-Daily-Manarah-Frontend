"use client";

import React, { useState } from "react";
import {
  Sprout,
  MessageCircle,
  Package,
  Phone,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import {
  agroCategories,
  agroProducts,
  AgroCategoryId,
  AGRO_WHATSAPP_DISPLAY,
  getAgroOrderUrl,
  getAgroGeneralWhatsAppUrl,
} from "@/data/agroProducts";

export default function ManarahAgroPage() {
  const [activeCategory, setActiveCategory] = useState<AgroCategoryId | "all">("all");

  const visibleCategories =
    activeCategory === "all"
      ? agroCategories
      : agroCategories.filter((c) => c.id === activeCategory);

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0e3e4d] text-white py-14 md:py-16 px-4 border-b border-amber-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-800/70 via-[#0e3e4d] to-[#071e26] opacity-95" />
        <div className="relative max-w-6xl mx-auto z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-300">
              <Sprout size={14} />
              <span>মানারা এগ্রো — খামার ও কৃষি সহায়তা</span>
