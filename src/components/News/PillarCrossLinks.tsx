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
    title: "মানারা ফাউন্ডেশন",
    badge: "মানবসেবা ও দাওয়াহ",
    description:
      "এতিম প্রতিপালন, জরুরি ত্রাণ ও দ্বীনি শিক্ষায় আমাদের সার্বিক কার্যক্রম দেখুন এবং উপদেষ্টা বা ডোনার হিসেবে যুক্ত হোন।",
    cta: "কার্যক্রম দেখুন",
    href: "/manarah-foundation",
    icon: HeartHandshake,
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
  {
    title: "মানারা ইসলামিক একাডেমি",
    badge: "ভর্তি ও নোটিশ",
    description:
      "আবাসিক ও অনাবাসিক শাখায় কুরআন ও আধুনিক শিক্ষার সমন্বিত পাঠদান—ভর্তি তথ্য ও সাম্প্রতিক নোটিশ বোর্ড দেখুন।",
    cta: "ভর্তি ও নোটিশ",
    href: "/manarah-academy",
    icon: GraduationCap,
    accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  },
  {
    title: "মানারা এগ্রো",
    badge: "খামার ও কৃষি পণ্য",
    description:
      "মানসম্মত ভুট্টা সাইলেজ, ক্যাটল ফিড, হাইব্রিড ঘাসের কাটিং ও পোল্ট্রি লিটার সরাসরি হোয়াটসঅ্যাপে অর্ডার করুন।",
    cta: "পণ্য দেখুন",
    href: "/manarah-agro",
    icon: Sprout,
    accent: "text-teal-700 dark:text-teal-400 bg-teal-500/10",
  },
];

