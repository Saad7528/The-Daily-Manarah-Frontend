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
            </span>
            <h1 className="font-serif text-3xl md:text-5xl font-black text-white leading-tight">
              মানসম্মত <span className="text-amber-400">গো-খাদ্য ও কৃষি উপকরণ</span> সরাসরি খামারে
            </h1>
            <p className="text-slate-200 text-sm md:text-base leading-relaxed">
              সাইলেজ, সুষম ক্যাটল ফিড, উচ্চফলনশীল ঘাসের কাটিং এবং শোধিত পোল্ট্রি লিটার—সবই এখন সরাসরি হোয়াটসঅ্যাপে অর্ডার করুন। কোনো ঝামেলাপূর্ণ চেকআউট নেই; এক ক্লিকে আমাদের সাথে কথা বলে নিশ্চিত করুন আপনার অর্ডার।
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getAgroGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-slate-950 font-bold px-5 py-2.5 rounded-md text-xs md:text-sm transition shadow-md"
              >
                <MessageCircle size={16} />
                <span>হোয়াটসঅ্যাপে সরাসরি কথা বলুন ({AGRO_WHATSAPP_DISPLAY})</span>
              </a>
              <a
                href={`tel:${AGRO_WHATSAPP_DISPLAY}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-4 py-2.5 rounded-md text-xs md:text-sm transition"
              >
                <Phone size={15} />
                <span>কল করুন</span>
              </a>
            </div>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-2 gap-3 w-full md:w-auto md:min-w-[290px]">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg p-3.5 space-y-1">
              <ShieldCheck size={18} className="text-amber-400" />
              <p className="text-xs font-bold text-white">১০০% মাননিয়ন্ত্রিত</p>
              <p className="text-[11px] text-slate-300">ক্ষতিকর কেমিক্যালমুক্ত খামার পণ্য</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg p-3.5 space-y-1">
              <MessageCircle size={18} className="text-[#25D366]" />
              <p className="text-xs font-bold text-white">সরাসরি হোয়াটসঅ্যাপ</p>
              <p className="text-[11px] text-slate-300">কার্ট ছাড়াই দ্রুত অর্ডার ও পরামর্শ</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg p-3.5 space-y-1 col-span-2">
              <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold">
                <CheckCircle2 size={14} />
                <span>খুচরা ও পাইকারি সরবরাহ সুবিধা</span>
              </div>
              <p className="text-[11px] text-slate-300">
                দেশের যেকোনো প্রান্তের খামারের জন্য কুরিয়ার ও ট্রান্সপোর্ট ডেলিভারি সুবিধা।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-color)] pb-4">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-md text-xs font-bold transition ${
              activeCategory === "all"
                ? "bg-[#0e3e4d] text-amber-300 dark:bg-amber-500 dark:text-slate-950 shadow-xs"
                : "bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-amber-500"
            }`}
          >
            সকল পণ্য ({agroProducts.length})
          </button>
          {agroCategories.map((cat) => {
            const count = agroProducts.filter((p) => p.categoryId === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-bold transition ${
                  isActive
                    ? "bg-[#0e3e4d] text-amber-300 dark:bg-amber-500 dark:text-slate-950 shadow-xs"
                    : "bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-amber-500"
                }`}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Categorized Sections */}
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const items = agroProducts.filter((p) => p.categoryId === category.id);
            return (
              <section key={category.id} id={category.id} className="space-y-5 scroll-mt-24">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-amber-500 pb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-serif font-black text-xl md:text-2xl text-[var(--text-primary)]">
                        {category.title}
                      </h2>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded">
                        {category.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    মোট {items.length.toLocaleString("bn-BD")}টি পণ্য
                  </span>
                </div>

                {/* Responsive Product Grid: 1-col on small mobile, 2-col on sm, 3-col on lg */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((product) => {
                    const orderUrl = getAgroOrderUrl(product);
                    return (
                      <a
                        key={product.id}
                        href={orderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-600/60 transition-all duration-300"
                      >
                        {/* Product Image */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-input)] border-b border-[var(--border-color)]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute top-3 left-3 bg-[#0e3e4d]/90 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded backdrop-blur-xs">
                            {category.title}
                          </span>
                        </div>

                        {/* Product Details */}
                        <div className="p-5 flex flex-col gap-3 flex-grow justify-between">
                          <div className="space-y-2">
                            <h3 className="font-serif font-black text-base text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors leading-snug">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                              {product.description}
                            </p>
                          </div>

                          <div className="space-y-3 pt-2 border-t border-[var(--border-color)]">
                            {/* Pack / Weight Info */}
                            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-input)] px-3 py-1.5 rounded-md">
                              <Package size={14} className="text-amber-500 shrink-0" />
                              <span>প্যাক/ওজন: {product.packInfo}</span>
                            </div>

                            {/* WhatsApp Order CTA */}
                            <div className="w-full flex items-center justify-center gap-2 bg-[#16a34a] group-hover:bg-[#15803d] text-white font-bold py-2.5 px-4 rounded-md text-xs transition shadow-xs">
                              <MessageCircle size={15} />
                              <span>হোয়াটসঅ্যাপে অর্ডার করুন</span>
                              <ExternalLink size={12} className="opacity-80" />
                            </div>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Direct Order Info Card */}
        <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-serif font-black text-lg md:text-xl text-[var(--text-primary)]">
              বড় খামারের জন্য পাইকারি অর্ডার বা পরামর্শ প্রয়োজন?
            </h3>
            <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
              আপনার খামারের গরুর সংখ্যা ও চাহিদা অনুযায়ী সাইলেজ বা ফিড নির্ধারণে আমাদের টিমের সাথে সরাসরি হোয়াটসঅ্যাপে কথা বলুন।
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-secondary)] font-medium">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-emerald-600" />
                গড়েয়া রোড, ঠাকুরগাঁও, বাংলাদেশ
              </span>
              <span className="flex items-center gap-1.5">
                <Phone size={14} className="text-emerald-600" />
                হোয়াটসঅ্যাপ ও হেল্পলাইন: {AGRO_WHATSAPP_DISPLAY}
              </span>
            </div>
          </div>
          <a
            href={getAgroGeneralWhatsAppUrl(
              "আসসালামু আলাইকুম, আমি আমার খামারের জন্য পাইকারি অর্ডার ও পরামর্শ সম্পর্কে জানতে চাচ্ছি।"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#0e3e4d] hover:bg-[#092b36] text-amber-300 font-bold px-6 py-3 rounded-md text-xs md:text-sm transition shadow-sm"
          >
            <MessageCircle size={16} />
            <span>হোয়াটসঅ্যাপে মেসেজ দিন</span>
          </a>
        </section>
      </div>
    </div>
  );
}
