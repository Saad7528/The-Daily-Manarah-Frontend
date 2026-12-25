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
