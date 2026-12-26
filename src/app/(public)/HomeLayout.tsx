"use client";

import React, { useState, useEffect } from "react";
import { HeroGrid, NewsItem } from "@/components/News/HeroGrid";
import {
  TrendingUp,
  Award,
  BookOpen,
  ShieldCheck,
  Mail,
  Send,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Package,
  MessageCircle,
  ArrowRight,
  Bell,
  Camera,
} from "lucide-react";
import Link from "next/link";
import { agroProducts, getAgroOrderUrl } from "@/data/agroProducts";
import { academyNotices } from "@/data/academyData";

// Fallback sample posts when backend is offline
const mockPosts: NewsItem[] = [
  {
    id: "p-1",
    title: "দেশের নতুন অর্থনৈতিক সংস্কার ও তরুণদের জন্য কর্মসংস্থান সৃষ্টি",
    slug: "politics-economic-reform-youth-jobs",
    summary:
      "দেশের চলমান অর্থনৈতিক সংস্কার নীতির আওতায় তথ্যপ্রযুক্তি খাতে লাখো তরুণের জন্য নতুন কর্মসংস্থান সৃষ্টির প্রতিশ্রুতি দেওয়া হয়েছে।",
    coverImage:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop",
    isVerified: true,
    category: { name: "জাতীয় ও রাজনীতি", slug: "politics" },
    author: { name: "কাজী রায়হান" },
    views: 4520,
    createdAt: new Date(),
  },
  {
    id: "p-2",
    title: "ফ্যাক্ট-চেক: সোশ্যাল মিডিয়ায় ভাইরাল হওয়া লবণের দাম বৃদ্ধির খবরটি গুজব",
    slug: "fact-check-salt-price-hike-rumor",
    summary:
      "সম্প্রতি ইন্টারনেটে ছড়ানো একটি পোস্টে দাবি করা হয়েছে বাজারে লবণের তীব্র সংকট দেখা দিয়েছে। আমাদের অনুসন্ধানে জানা গেছে খবরটি সম্পূর্ণ ভিত্তিহীন।",
    coverImage:
      "https://images.unsplash.com/photo-1595954418607-1e68717d2678?w=800&auto=format&fit=crop",
    isVerified: true,
    category: { name: "ফ্যাক্ট-চেক ও গবেষণা", slug: "fact-check-research" },
    author: { name: "সারাহ তাসনিম" },
    views: 2450,
    createdAt: new Date(Date.now() - 3600000 * 2),
  },
  {
    id: "p-3",
    title: "মাঠের গল্প: উত্তরাঞ্চলে বন্যায় ক্ষতিগ্রস্তদের পাশে মানারাহ ফাউন্ডেশন",
    slug: "field-reports-manarah-foundation-flood-relief",
    summary:
      "বন্যার পানিতে ঘরবাড়ি হারানো ঠাকুরগাঁও ও দিনাজপুরের দুর্গম গ্রামের শত শত পরিবারের মাঝে খাদ্য ও শুকনো রেশন পৌঁছানোর চিত্র।",
    coverImage:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop",
    isVerified: true,
    category: { name: "মানবসেবা ও সমাজ", slug: "humanity-society" },
    author: { name: "আহমেদ ফয়সাল" },
    views: 1890,
    createdAt: new Date(Date.now() - 3600000 * 5),
  },
  {
    id: "p-4",
    title: "প্র্যাকটিসিং মুসলিম: আধুনিক ব্যস্ততায় পাঁচ ওয়াক্ত সালাত বজায় রাখার কৌশল",
    slug: "practicing-muslim-maintaining-prayers-busy-life",
    summary:
      "কর্মব্যস্ত জীবনের মাঝেও আল্লাহর হুকুম পালনে সময় নির্ধারণ, মানসিক একাগ্রতা বৃদ্ধি ও জামায়াতে নামাজ আদায়ের সেরা গাইডলাইন।",
    coverImage:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop",
    isVerified: true,
    category: { name: "দাওয়াহ ও ইসলামিক জীবন", slug: "islamic-life" },
    author: { name: "সারাহ তাসনিম" },
    views: 3100,
    createdAt: new Date(Date.now() - 3600000 * 12),
  },
];

export function HomeLayout({ initialPosts }: { initialPosts: NewsItem[] }) {
  const [activeTab, setActiveTab] = useState<"trending" | "editors">("trending");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [posts, setPosts] = useState<NewsItem[]>(
    initialPosts && initialPosts.length > 0 ? initialPosts : mockPosts
  );

  const getCategoryPosts = (catSlug: string) => {
    return posts.filter(
      (p) =>
        p.category.slug === catSlug ||
        p.category.slug.startsWith(catSlug + "-") ||
        (p as any).categorySlug === catSlug
    );
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:5000"}/api/posts`
        );
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            setPosts(data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch homepage posts:", err);
      }
    };
    fetchPosts();
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubscribed(false);

    if (!email.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:5000"}/api/subscriptions`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
      } else {
        const err = await res.json();
        setErrorMsg(err.error || "সাবস্ক্রাইব করা সম্ভব হয়নি।");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("সার্ভার ত্রুটি ঘটেছে।");
    } finally {
      setLoading(false);
    }
  };

  // Real category slices
  const politicsPosts = getCategoryPosts("politics");
  const factPosts = getCategoryPosts("fact-check-research");
  const dawahPosts = getCategoryPosts("islamic-life");
  const humanityPosts = getCategoryPosts("humanity-society");
  const opinionPosts = getCategoryPosts("opinion-editorial");
  const multimediaPosts = getCategoryPosts("multimedia");

  // Real trending posts sorted by views
  const trendingPosts = [...posts]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  const featuredAgro = agroProducts.filter((p) => p.featured).slice(0, 4);
  const latestNotice = academyNotices[0];

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10 flex-grow">
      {/* ══════════════════════════════════════════════════════════════
          1. TOP NEWS SECTION: Hero Spotlight + National News + Sidebar
      ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main News Column (lg:col-span-8) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <div className="flex items-center gap-2">
              <Award size={20} className="text-[var(--accent-color)]" />
              <h2 className="font-serif font-black text-lg md:text-xl text-[var(--text-primary)]">
                শীর্ষ সংবাদ ও জাতীয় প্রতিবেদন
              </h2>
            </div>
            <Link
              href="/category/politics"
              className="text-xs font-bold text-[var(--accent-color)] hover:underline"
            >
              সকল জাতীয় খবর →
            </Link>
          </div>

          <HeroGrid posts={posts} />

          {/* National & Politics Priority Row */}
          {politicsPosts.length > 0 && (
            <section className="flex flex-col gap-4 pt-2">
              <div className="flex items-center justify-between border-b-2 border-amber-500 pb-2">
                <h3 className="font-serif font-black text-base md:text-lg text-[var(--text-primary)] tracking-wide">
                  জাতীয় ও রাজনীতি
                </h3>
                <Link
                  href="/category/politics"
                  className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors"
                >
                  সব খবর →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 flex flex-col gap-3 group">
                  <Link
                    href={`/article/${politicsPosts[0].slug}`}
                    className="relative block overflow-hidden rounded-lg aspect-[16/10] border border-[var(--border-color)] bg-[var(--bg-card)]"
                  >
                    <img
                      src={politicsPosts[0].coverImage}
                      alt={politicsPosts[0].title}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-102"
                    />
                  </Link>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-[var(--text-secondary)]">
                      {new Date(politicsPosts[0].createdAt).toLocaleDateString("bn-BD", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <Link href={`/article/${politicsPosts[0].slug}`}>
                      <h4 className="font-serif font-black text-sm md:text-base text-[var(--text-primary)] hover:text-[var(--accent-color)] transition-colors leading-snug">
                        {politicsPosts[0].title}
                      </h4>
                    </Link>
                    {politicsPosts[0].summary && (
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {politicsPosts[0].summary}
                      </p>
                    )}
                  </div>
                </div>
                <div className="md:col-span-5 flex flex-col gap-4">
                  {politicsPosts.slice(1, 4).map((post) => (
                    <div
                      key={post.id}
                      className="flex gap-3 justify-between items-start pb-3 border-b border-[var(--border-color)] last:border-0 last:pb-0 group"
                    >
                      <div className="flex flex-col gap-1 w-2/3">
                        <span className="text-[9px] font-bold text-[var(--text-secondary)]">
                          {new Date(post.createdAt).toLocaleDateString("bn-BD", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </span>
                        <Link href={`/article/${post.slug}`}>
                          <h5 className="font-serif font-black text-xs text-[var(--text-primary)] hover:text-[var(--accent-color)] transition-colors leading-snug line-clamp-2">
                            {post.title}
                          </h5>
                        </Link>
                      </div>
                      <Link
                        href={`/article/${post.slug}`}
                        className="relative block overflow-hidden rounded-md w-16 h-16 shrink-0 border border-[var(--border-color)]"
                      >
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Clean Sidebar Column (lg:col-span-4) */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          {/* Real Trending & Opinion Widget */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-5 shadow-xs flex flex-col gap-4">
            <div className="flex bg-[var(--bg-input)] p-1 rounded-md gap-1">
              <button
                onClick={() => setActiveTab("trending")}
                className={`w-1/2 py-2 text-xs font-bold rounded-md transition-all ${
                  activeTab === "trending"
                    ? "bg-[var(--bg-card)] text-[var(--accent-color)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:opacity-90"
                }`}
              >
                সর্বাধিক পঠিত
              </button>
              <button
                onClick={() => setActiveTab("editors")}
                className={`w-1/2 py-2 text-xs font-bold rounded-md transition-all ${
                  activeTab === "editors"
                    ? "bg-[var(--bg-card)] text-[var(--accent-color)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:opacity-90"
                }`}
              >
                মতামত ও কলাম
              </button>
            </div>

            {activeTab === "trending" ? (
              <div className="flex flex-col divide-y divide-[var(--border-color)]">
                {trendingPosts.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={`/article/${item.slug}`}
                    className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 group"
                  >
                    <span className="shrink-0 flex items-center justify-center bg-[var(--bg-input)] text-[var(--accent-color)] font-serif font-black text-sm w-7 h-7 rounded-md">
                      {(idx + 1).toLocaleString("bn-BD")}
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold group-hover:text-[var(--accent-color)] text-[var(--text-primary)] transition leading-snug line-clamp-2">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-[var(--text-secondary)] flex items-center gap-1 font-medium">
                        <TrendingUp size={10} /> {(item.views || 0).toLocaleString("bn-BD")} বার পঠিত
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-[var(--border-color)]">
                {(opinionPosts.length > 0 ? opinionPosts : posts).slice(0, 4).map((item) => (
                  <Link
                    key={item.id}
                    href={`/article/${item.slug}`}
                    className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 group"
                  >
                    <span className="text-[10px] font-bold text-[var(--accent-color)]">
                      {item.author?.name || "সম্পাদকীয় ডেস্ক"}
                    </span>
                    <span className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition leading-snug line-clamp-2">
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Academy Admission & Notice Quick Card */}
          <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-5 shadow-xs flex flex-col gap-3.5">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
              <h3 className="font-serif font-black text-sm text-[var(--text-primary)] flex items-center gap-2">
                <GraduationCap size={17} className="text-amber-500" />
                <span>মানারা ইসলামিক একাডেমি</span>
              </h3>
              <span className="text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded">
                ভর্তি চলছে
              </span>
            </div>

            {latestNotice && (
              <div className="bg-[var(--bg-input)] rounded-md p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  <Bell size={11} />
                  <span>সাম্প্রতিক নোটিশ • {latestNotice.date}</span>
                </div>
                <p className="text-xs font-bold text-[var(--text-primary)] leading-snug">
                  {latestNotice.title}
                </p>
              </div>
            )}

            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
              আবাসিক ও অনাবাসিক শাখায় কুরআন-সুন্নাহ ও আধুনিক শিক্ষার সমন্বিত পাঠদান।
            </p>

            <Link
              href="/manarah-academy"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0e3e4d] hover:bg-[#092b36] text-amber-300 font-bold py-2.5 rounded-md text-xs transition"
            >
              <span>ভর্তি তথ্য ও নোটিশ বোর্ড</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          2. MIDDLE BAND A: মানারা ফাউন্ডেশন আপডেট ব্লক
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden rounded-lg bg-[#0e3e4d] text-white border border-amber-500/25 p-6 md:p-8 shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-800/50 via-[#0e3e4d] to-[#071e26]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full">
              <HeartHandshake size={13} />
              <span>মানারা ফাউন্ডেশন • নিবন্ধন নং: ৩৩০৯/২০২৫</span>
            </span>
            <h2 className="font-serif font-black text-xl md:text-2xl text-white leading-snug">
              দাওয়াহ, শিক্ষা ও আর্তমানবতার সেবায় <span className="text-amber-400">মানারা ফাউন্ডেশন</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
              এতিম প্রতিপালন, শীতবস্ত্র ও বন্যার্তদের ত্রাণ, বিশুদ্ধ পানির টিউবওয়েল স্থাপন এবং কর্মসংস্থান সৃষ্টির মাধ্যমে একটি কল্যাণমুখী সমাজ গঠনে আমরা কাজ করে যাচ্ছি। আপনিও উপদেষ্টা বা ডোনার হিসেবে যুক্ত হতে পারেন।
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/manarah-foundation"
                className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-md text-xs transition"
              >
                <span>ফাউন্ডেশনের কার্যক্রম দেখুন</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/donate"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-2.5 rounded-md text-xs transition"
              >
                <span>অনুদান দিন</span>
              </Link>
            </div>
          </div>

          {/* 3 Compact Foundation Focus Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-md p-3.5">
              <h4 className="font-serif font-bold text-xs text-amber-300">এতিম ও শিক্ষা তহবিল</h4>
              <p className="text-[11px] text-slate-200 mt-0.5">
                এতিম ও অসচ্ছল মেধাবী শিক্ষার্থীদের পড়াশোনা ও পূর্ণ অভিভাবকত্ব।
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-md p-3.5">
              <h4 className="font-serif font-bold text-xs text-amber-300">ত্রাণ ও স্বাবলম্বীকরণ</h4>
              <p className="text-[11px] text-slate-200 mt-0.5">
                দুর্যোগে জরুরি সহায়তা ও সক্ষম প্রজেক্টের মাধ্যমে স্থায়ী কর্মসংস্থান।
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-md p-3.5">
              <h4 className="font-serif font-bold text-xs text-amber-300">উপদেষ্টা ও ডোনার নেটওয়ার্ক</h4>
              <p className="text-[11px] text-slate-200 mt-0.5">
                ১০০% স্বচ্ছতা ও অডিটকৃত হিসাবের মাধ্যমে নিয়মিত সাদাকাহ জারিয়া।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          3. MIDDLE BAND B: মানারা এগ্রো — ফিচার্ড কার্ড ব্যান্ড
      ══════════════════════════════════════════════════════════════ */}
      <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-6 md:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b-2 border-emerald-600 pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Sprout size={13} />
              <span>মানারা এগ্রো — সরাসরি হোয়াটসঅ্যাপ অর্ডার</span>
            </span>
            <h2 className="font-serif font-black text-xl md:text-2xl text-[var(--text-primary)] mt-0.5">
              খামারের জন্য মানসম্মত সাইলেজ, ফিড ও ঘাসের কাটিং
            </h2>
          </div>
          <Link
            href="/manarah-agro"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0"
          >
            <span>সকল এগ্রো পণ্য দেখুন</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredAgro.map((product) => (
            <a
              key={product.id}
              href={getAgroOrderUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-emerald-600/70 rounded-lg overflow-hidden transition-all hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-input)] border-b border-[var(--border-color)]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex flex-col justify-between gap-3 flex-grow">
                <div className="space-y-1.5">
                  <h3 className="font-serif font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-color)] leading-snug line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>
                <div className="space-y-2.5 pt-2 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
                    <Package size={13} className="text-amber-500 shrink-0" />
                    <span className="truncate">{product.packInfo}</span>
                  </div>
                  <div className="w-full flex items-center justify-center gap-1.5 bg-[#16a34a] group-hover:bg-[#15803d] text-white font-bold py-2 px-3 rounded-md text-[11px] transition">
                    <MessageCircle size={13} />
                    <span>হোয়াটসঅ্যাপে অর্ডার করুন</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          4. CURATED NEWS CATEGORIES (Compact & Non-Repetitive)
      ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: ফ্যাক্ট-চেক ও গবেষণা */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-amber-500 pb-2">
            <h3 className="font-serif font-black text-base text-[var(--text-primary)] flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-[var(--accent-color)]" />
              <span>ফ্যাক্ট-চেক ও গবেষণা</span>
            </h3>
            <Link
              href="/category/fact-check-research"
              className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-color)]"
            >
              সব →
            </Link>
          </div>
          {factPosts.length > 0 ? (
            <div className="flex flex-col gap-3">
              <Link
                href={`/article/${factPosts[0].slug}`}
                className="group flex flex-col gap-2"
              >
                <div className="overflow-hidden rounded-lg aspect-[16/10] border border-[var(--border-color)] bg-[var(--bg-card)]">
                  <img
                    src={factPosts[0].coverImage}
                    alt={factPosts[0].title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-serif font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-color)] leading-snug line-clamp-2">
                  {factPosts[0].title}
                </h4>
              </Link>
              {factPosts.slice(1, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/article/${post.slug}`}
                  className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-color)] border-t border-[var(--border-color)] pt-2.5 leading-snug line-clamp-2"
                >
                  • {post.title}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">কোনো সংবাদ পাওয়া যায়নি</p>
          )}
        </section>

        {/* Column 2: দাওয়াহ ও ইসলামিক জীবন */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-emerald-600 pb-2">
            <h3 className="font-serif font-black text-base text-[var(--text-primary)] flex items-center gap-1.5">
              <BookOpen size={16} className="text-emerald-600" />
              <span>ইসলামিক জীবন</span>
            </h3>
            <Link
              href="/category/islamic-life"
              className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-color)]"
            >
              সব →
            </Link>
          </div>
          {dawahPosts.length > 0 ? (
            <div className="flex flex-col gap-3">
              <Link
                href={`/article/${dawahPosts[0].slug}`}
                className="group flex flex-col gap-2"
              >
                <div className="overflow-hidden rounded-lg aspect-[16/10] border border-[var(--border-color)] bg-[var(--bg-card)]">
                  <img
                    src={dawahPosts[0].coverImage}
                    alt={dawahPosts[0].title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-serif font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-color)] leading-snug line-clamp-2">
                  {dawahPosts[0].title}
                </h4>
              </Link>
              {dawahPosts.slice(1, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/article/${post.slug}`}
                  className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-color)] border-t border-[var(--border-color)] pt-2.5 leading-snug line-clamp-2"
                >
                  • {post.title}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">কোনো সংবাদ পাওয়া যায়নি</p>
          )}
        </section>

        {/* Column 3: মানবসেবা ও মাল্টিমিডিয়া */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-emerald-600 pb-2">
            <h3 className="font-serif font-black text-base text-[var(--text-primary)] flex items-center gap-1.5">
              <Camera size={16} className="text-emerald-600" />
              <span>মানবসেবা ও সমাজ</span>
            </h3>
            <Link
              href="/category/humanity-society"
              className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-color)]"
            >
              সব →
            </Link>
          </div>
          {(humanityPosts.length > 0 ? humanityPosts : multimediaPosts).length > 0 ? (
            <div className="flex flex-col gap-3">
              {(() => {
                const list = humanityPosts.length > 0 ? humanityPosts : multimediaPosts;
                return (
                  <>
                    <Link
                      href={`/article/${list[0].slug}`}
                      className="group flex flex-col gap-2"
                    >
                      <div className="overflow-hidden rounded-lg aspect-[16/10] border border-[var(--border-color)] bg-[var(--bg-card)]">
                        <img
                          src={list[0].coverImage}
                          alt={list[0].title}
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h4 className="font-serif font-black text-sm text-[var(--text-primary)] group-hover:text-[var(--accent-color)] leading-snug line-clamp-2">
                        {list[0].title}
                      </h4>
                    </Link>
                    {list.slice(1, 3).map((post) => (
                      <Link
                        key={post.id}
                        href={`/article/${post.slug}`}
                        className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-color)] border-t border-[var(--border-color)] pt-2.5 leading-snug line-clamp-2"
                      >
                        • {post.title}
                      </Link>
                    ))}
                  </>
                );
              })()}
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">কোনো সংবাদ পাওয়া যায়নি</p>
          )}
        </section>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          5. COMPACT NEWSLETTER & TELEGRAM STRIP
      ══════════════════════════════════════════════════════════════ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Newsletter */}
        <div className="lg:col-span-7 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 p-5 md:p-6 rounded-lg flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif font-black text-base md:text-lg flex items-center gap-2">
              <Mail size={18} />
              <span>ডেইলি মানারাহ্ নিউজলেটার</span>
            </h3>
            <p className="text-xs text-slate-900 font-medium">
              গুরুত্বপূর্ণ জাতীয় সংবাদ ও ফ্যাক্ট-চেক আপডেট সরাসরি ইনবক্সে পান।
            </p>
          </div>

          {subscribed ? (
            <div className="bg-white text-emerald-800 font-bold p-3 rounded-md text-xs border border-emerald-300">
              ✓ ধন্যবাদ! আপনার ইমেইলটি সফলভাবে নিউজলেটারে যুক্ত হয়েছে।
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex gap-2 bg-white p-1.5 rounded-md border border-amber-300 w-full"
            >
              <input
                type="email"
                required
                placeholder="আপনার ইমেইল অ্যাড্রেস..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-0 rounded px-2.5 py-1.5 text-xs w-full outline-none text-slate-900 placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-1.5 rounded-md text-xs transition shrink-0"
              >
                {loading ? "..." : "সাবস্ক্রাইব"}
              </button>
            </form>
          )}
          {errorMsg && <p className="text-xs text-red-900 font-bold">{errorMsg}</p>}
        </div>

        {/* Telegram Channel */}
        <div className="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-color)] p-5 md:p-6 rounded-lg flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif font-black text-base md:text-lg flex items-center gap-2 text-sky-600 dark:text-amber-400">
              <Send size={17} />
              <span>টেলিগ্রাম চ্যানেল</span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              তাৎক্ষণিক ব্রেকিং নিউজ ও গুরুত্বপূর্ণ নোটিফিকেশন পেতে যুক্ত হোন।
            </p>
          </div>
          <a
            href="https://t.me/dailymanarah"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-sky-600 hover:bg-sky-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold px-4 py-2.5 rounded-md text-xs flex items-center justify-center gap-2 transition"
          >
            <Send size={14} />
            <span>চ্যানেলে যুক্ত হোন</span>
          </a>
        </div>
      </section>
    </div>
  );
}
