import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Building2,
  Home,
  Bell,
  CheckCircle2,
  Calendar,
  Phone,
  MapPin,
  MessageCircle,
  BookOpen,
  ClipboardList,
  HeartHandshake,
} from "lucide-react";
import {
  academyBranches,
  admissionSteps,
  academyNotices,
  ACADEMY_PHONE_DISPLAY,
  getAcademyWhatsAppUrl,
} from "@/data/academyData";

export default function ManarahAcademyPage() {
  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#0e3e4d] text-white py-14 md:py-16 px-4 border-b border-amber-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/70 via-[#0e3e4d] to-[#071e26] opacity-95" />
        <div className="relative max-w-6xl mx-auto z-10 text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold text-amber-300">
            <GraduationCap size={15} />
            <span>মানারা ফাউন্ডেশন পরিচালিত দ্বীনি ও আধুনিক শিক্ষাপ্রতিষ্ঠান</span>
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-black text-white">
            মানারা ইসলামিক <span className="text-amber-400">একাডেমি</span>
          </h1>
          <p className="text-slate-200 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            পবিত্র কুরআন ও সুন্নাহর বিশুদ্ধ শিক্ষার পাশাপাশি যুগোপযোগী সাধারণ শিক্ষার সমন্বয়ে নৈতিক, দক্ষ ও আদর্শ প্রজন্ম গড়ে তোলার এক বিশ্বস্ত প্রতিষ্ঠান।
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#admission"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-md text-xs md:text-sm transition shadow-md"
            >
              <ClipboardList size={16} />
              <span>ভর্তি তথ্য দেখুন</span>
            </a>
            <a
              href="#notices"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-2.5 rounded-md text-xs md:text-sm transition"
            >
              <Bell size={15} />
              <span>নোটিশ বোর্ড</span>
            </a>
            <a
              href={getAcademyWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb858] text-slate-950 font-bold px-5 py-2.5 rounded-md text-xs md:text-sm transition"
            >
              <MessageCircle size={15} />
              <span>হোয়াটসঅ্যাপে যোগাযোগ</span>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 1. Residential & Non-Residential Branches */}
        <section id="branches" className="space-y-6 scroll-mt-24">
          <div className="border-b-2 border-amber-500 pb-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-serif font-black text-2xl text-[var(--text-primary)] flex items-center gap-2">
                <BookOpen size={22} className="text-amber-500" />
                <span>আবাসিক ও অনাবাসিক শাখা</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                শিক্ষার্থীদের বয়স ও অভিভাবকদের সুবিধা অনুযায়ী দুটি পৃথক ও সুশৃঙ্খল ব্যবস্থাপনা
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
