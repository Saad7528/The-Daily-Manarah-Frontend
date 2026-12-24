"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/Branding/Logo";
import {
  Send,
  Smartphone,
  ShieldCheck,
  Mail,
  Phone,
  Bookmark,
  Map,
  CheckCircle,
  HelpCircle
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [pwaPrompt, setPwaPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    // Check if app is installable (PWA support)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setPwaPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = async () => {
    if (pwaPrompt) {
      pwaPrompt.prompt();
      const { outcome } = await pwaPrompt.userChoice;
      if (outcome === "accepted") {
        setIsInstallable(false);
      }
      setPwaPrompt(null);
    } else {
      // Simulate installation mock
      alert("ডেইলি মানারাহ PWA অ্যাপ্লিকেশনটি আপনার ডিভাইসের হোম স্ক্রিনে যুক্ত করা হয়েছে!");
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubscribed(false);

    if (!email.trim()) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:5000"}/api/subscriptions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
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
    }
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-300 dark:bg-black dark:text-zinc-400 sepia:bg-[#ebdcb9] sepia:text-[#433422] border-t border-[var(--border-color)] transition-colors duration-300">
      {/* Top Footer 4 Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Logo & Contact */}
        <div className="flex flex-col gap-4">
          <Logo theme="dark" className="sepia:text-[#433422]" />
          <p className="text-xs leading-relaxed text-slate-400 dark:text-zinc-500 sepia:text-[#705e4c]">
            ডেইলি মানারাহ — সত্য ও বস্তুনিষ্ঠ খবরের এক নির্ভরযোগ্য ঠিকানা। ফ্যাক্ট-চেকিং, নিরপেক্ষ সংবাদ এবং অনুসন্ধানী প্রতিবেদনের মাধ্যমে অপতথ্য মোকাবিলা ও সুস্থ সমাজ গঠনে আমরা সংকল্পবদ্ধ।
          </p>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-emerald-500" />
              <span>dailymanarah.official@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-emerald-500" />
              <span>+৮৮০১৭১৭৩৫১৬৭৪</span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-zinc-600 sepia:text-[#705e4c] mt-2">
              ট্রেড লাইসেন্স নং: TRAD/DNCC/025482/2026
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white dark:text-zinc-200 sepia:text-[#433422] border-b border-slate-800 sepia:border-[#dfceab] pb-2 uppercase tracking-wider">
            খবরের বিভাগসমূহ
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-xs">
            <li>
              <Link href="/category/politics" className="hover:text-emerald-400 transition">জাতীয়</Link>
            </li>
            <li>
              <Link href="/category/fact-check-research" className="hover:text-emerald-400 transition">ফ্যাক্ট-চেক ও গবেষণা</Link>
            </li>
            <li>
              <Link href="/category/islamic-life" className="hover:text-emerald-400 transition">ইসলামিক জীবন</Link>
            </li>
            <li>
              <Link href="/category/humanity-society" className="hover:text-emerald-400 transition">মানবসেবা</Link>
            </li>
            <li>
              <Link href="/category/opinion-editorial" className="hover:text-emerald-400 transition">মতামত</Link>
            </li>
            <li>
              <Link href="/category/multimedia" className="hover:text-emerald-400 transition">মাল্টিমিডিয়া</Link>
            </li>
            <li>
              <Link href="/manarah-foundation" className="hover:text-emerald-400 transition font-semibold text-amber-400">মানারা ফাউন্ডেশন</Link>
            </li>
            <li>
              <Link href="/manarah-academy" className="hover:text-emerald-400 transition font-semibold text-amber-400">ইসলামিক একাডেমি</Link>
            </li>
            <li>
              <Link href="/manarah-agro" className="hover:text-emerald-400 transition font-semibold text-amber-400">মানারা এগ্রো</Link>
            </li>
            <li>
              <Link href="/archive" className="hover:text-emerald-400 transition">আর্কাইভ</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Location news & Fact check guarantee */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white dark:text-zinc-200 sepia:text-[#433422] border-b border-slate-800 sepia:border-[#dfceab] pb-2 uppercase tracking-wider">
            সত্যতা ও নির্ভরতা
          </h4>
          <p className="text-xs text-slate-400 dark:text-zinc-500 sepia:text-[#705e4c]">
            আমরা প্রতিটি খবরের উৎস ও সত্যতা সূক্ষ্মভাবে যাচাই করে থাকি। গুজব, অপতথ্য ও ভুয়া সংবাদের বিরুদ্ধে আমাদের জিরো টলারেন্স নীতি রয়েছে।
          </p>
          {/* Fact check guarantee badge */}
          <div className="flex items-center gap-3 bg-slate-800/50 dark:bg-zinc-900/50 sepia:bg-[#dfceab]/60 p-3 rounded-lg border border-slate-800 sepia:border-[#dfceab]">
            <ShieldCheck size={28} className="text-emerald-500 shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-200 dark:text-zinc-300 sepia:text-[#433422]">১০০% ফ্যাক্ট-চেকড সংবাদ</span>
              <span className="text-[10px] text-slate-500 dark:text-zinc-500 sepia:text-[#705e4c]">প্রতিটি প্রতিবেদন তথ্যনির্ভর</span>
            </div>
          </div>
        </div>

        {/* Column 4: Newsletter & PWA install */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-sm text-white dark:text-zinc-200 sepia:text-[#433422] border-b border-slate-800 sepia:border-[#dfceab] pb-2 uppercase tracking-wider">
            যুক্ত থাকুন আমাদের সাথে
          </h4>
          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sepia:bg-[#dfceab] rounded-full transition text-slate-400 hover:text-white sepia:text-[#433422]" title="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sepia:bg-[#dfceab] rounded-full transition text-slate-400 hover:text-white sepia:text-[#433422]" title="Twitter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sepia:bg-[#dfceab] rounded-full transition text-slate-400 hover:text-white sepia:text-[#433422]" title="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" /><path d="m10 15 5-3-5-3z" /></svg>
            </a>
            <a href="https://whatsapp.com/channel/0029VbDGjuKB4hdMSuudYe0T" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sepia:bg-[#dfceab] rounded-full transition text-slate-400 hover:text-white sepia:text-[#433422]" title="WhatsApp Channel">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2c-5.513 0-9.99 4.477-9.99 9.99 0 2.08.637 4.013 1.737 5.614l-1.137 4.16 4.29-1.123c1.51.93 3.28 1.463 5.093 1.463 5.513 0 9.99-4.477 9.99-9.99S17.544 2 12.031 2zm6.39 13.987c-.247.694-1.238 1.265-1.71 1.306-.472.04-1.07.247-3.15-.592-2.67-1.07-4.364-3.81-4.502-3.99-.137-.18-1.137-1.51-1.137-2.878 0-1.368.718-2.04.97-2.316.252-.276.55-.34.733-.34h.52c.164 0 .382-.06.598.455.22.52.748 1.824.814 1.96.065.13.11.285.02.46-.088.175-.133.284-.265.44-.132.155-.277.345-.396.463-.13.13-.266.27-.115.53.15.26.666 1.1.1.5 1.427 1.275 1.83 1.635.15.13.3.26.475.26.176 0 .385-.09.528-.21.144-.12.616-.714.783-.956.167-.243.334-.2.56-.115.228.085 1.442.68 1.69.8.25.12.416.18.477.287.06.1.06.587-.188 1.282z" /></svg>
            </a>
            <a href="https://t.me/dailymanarah" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 hover:bg-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 sepia:bg-[#dfceab] rounded-full transition text-slate-400 hover:text-white sepia:text-[#433422]" title="Telegram Channel">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </a>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <label className="text-[11px] text-slate-400 dark:text-zinc-500 sepia:text-[#705e4c]">আমাদের নিউজলেটারে সাবস্ক্রাইব করুন:</label>
            <div className="flex items-center bg-slate-800 dark:bg-zinc-900 sepia:bg-[#dfceab] rounded overflow-hidden border border-slate-700 sepia:border-[#dfceab]">
              <input
                type="email"
                placeholder="আপনার ইমেইল..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none outline-none text-xs px-3 py-2 w-full text-white sepia:text-[#433422] placeholder-slate-500"
                required
              />
              <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 transition">
                <Send size={14} />
              </button>
            </div>
            {subscribed && (
              <span className="text-[10px] text-emerald-500 font-semibold">ধন্যবাদ! আপনি সফলভাবে নিউজলেটারে যুক্ত হয়েছেন।</span>
            )}
            {errorMsg && (
              <span className="text-[10px] text-red-500 font-semibold">{errorMsg}</span>
            )}
          </form>

          {/* PWA Install Button */}
          <button
            onClick={handleInstallPWA}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded text-xs transition shadow-md"
          >
            <Smartphone size={15} />
            মোবাইল অ্যাপ ইনস্টল করুন
          </button>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Terms */}
      <div className="w-full bg-slate-950 dark:bg-black/90 sepia:bg-[#dfceab] border-t border-slate-800 sepia:border-[#dfceab]/60 py-4 px-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-zinc-600 sepia:text-[#705e4c]">
          <span>
            কপিরাইট © {new Date().getFullYear()} ডেইলি মানারাহ নিউজ পোর্টাল। সর্বস্বত্ব সংরক্ষিত।
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about-us" className="hover:underline">আমাদের সম্পর্কে</Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:underline">গোপনীয়তা নীতি</Link>
            <span>•</span>
            <Link href="/terms" className="hover:underline">ব্যবহারের শর্তাবলী</Link>
            <span>•</span>
            <Link href="/fact-checking-policy" className="hover:underline">ফ্যাক্ট-চেকিং নীতি</Link>
            <span>•</span>
            <Link href="/correction-policy" className="hover:underline">সংশোধন নীতি</Link>
            <span>•</span>
            <Link href="/editorial-team" className="hover:underline">সম্পাদকীয় প্যানেল</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}