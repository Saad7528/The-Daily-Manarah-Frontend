import React from "react";
import Link from "next/link";
import {
  HeartHandshake,
  GraduationCap,
  Sprout,
  ArrowRight,
} from "lucide-react";

const pillars = [
  {
    title: "মানারাহ ফাউন্ডেশন",
    badge: "মানবসেবা ও দাওয়াহ",
    description:
      "এতিম প্রতিপালন, জরুরি ত্রাণ ও দ্বীনি শিক্ষায় আমাদের সার্বিক কার্যক্রম দেখুন এবং উপদেষ্টা বা ডোনার হিসেবে যুক্ত হোন।",
    cta: "কার্যক্রম দেখুন",
    href: "/manarah-foundation",
    icon: HeartHandshake,
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
  {
    title: "মানারাহ ইসলামিক একাডেমি",
    badge: "ভর্তি ও নোটিশ",
    description:
      "আবাসিক ও অনাবাসিক শাখায় কুরআন ও আধুনিক শিক্ষার সমন্বিত পাঠদান—ভর্তি তথ্য ও সাম্প্রতিক নোটিশ বোর্ড দেখুন।",
    cta: "ভর্তি ও নোটিশ",
    href: "/manarah-academy",
    icon: GraduationCap,
    accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  },
  {
    title: "মানারাহ এগ্রো",
    badge: "খামার ও কৃষি পণ্য",
    description:
      "মানসম্মত ভুট্টা সাইলেজ, ক্যাটল ফিড, হাইব্রিড ঘাসের কাটিং ও পোল্ট্রি লিটার সরাসরি হোয়াটসঅ্যাপে অর্ডার করুন।",
    cta: "পণ্য দেখুন",
    href: "/manarah-agro",
    icon: Sprout,
    accent: "text-teal-700 dark:text-teal-400 bg-teal-500/10",
  },
];

export function PillarCrossLinks() {
  return (
    <section
      aria-label="মানারাহর অন্যান্য উদ্যোগ"
      className="my-4 pt-6 border-t border-[var(--border-color)] space-y-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-serif font-black text-base md:text-lg text-[var(--text-primary)]">
            মানারাহর অন্যান্য কার্যক্রম ও উদ্যোগ
          </h3>
          <p className="text-[11px] text-[var(--text-secondary)]">
            সংবাদের পাশাপাশি আমাদের ফাউন্ডেশন, একাডেমি ও এগ্রো সেবা সম্পর্কে জানুন
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="group bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] rounded-lg p-4 flex flex-col justify-between gap-3 shadow-xs hover:shadow-md transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${pillar.accent}`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--bg-input)] text-[var(--text-secondary)]">
                    {pillar.badge}
                  </span>
                </div>
                <h4 className="font-serif font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-color)] pt-2 border-t border-[var(--border-color)]">
                <span>{pillar.cta}</span>
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
