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
            <span>মানারাহ ফাউন্ডেশন পরিচালিত দ্বীনি ও আধুনিক শিক্ষাপ্রতিষ্ঠান</span>
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-black text-white">
            মানারাহ ইসলামিক <span className="text-amber-400">একাডেমি</span>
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
            {academyBranches.map((branch) => {
              const Icon = branch.type === "আবাসিক" ? Building2 : Home;
              return (
                <div
                  key={branch.id}
                  className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-6 shadow-xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-lg bg-[#0e3e4d]/10 dark:bg-amber-500/15 text-[#0e3e4d] dark:text-amber-400 flex items-center justify-center shrink-0">
                          <Icon size={22} />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            {branch.type} বিভাগ
                          </span>
                          <h3 className="font-serif font-black text-lg text-[var(--text-primary)]">
                            {branch.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {branch.tagline}
                    </p>

                    <ul className="space-y-2.5 pt-2 border-t border-[var(--border-color)]">
                      {branch.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-[var(--text-primary)]"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getAcademyWhatsAppUrl(
                      `আসসালামু আলাইকুম, আমি মানারাহ ইসলামিক একাডেমির "${branch.name}"-এ ভর্তি সম্পর্কে জানতে চাই।`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[var(--bg-input)] hover:bg-[#0e3e4d] hover:text-amber-300 text-[var(--text-primary)] border border-[var(--border-color)] font-bold py-2.5 px-4 rounded-md text-xs transition"
                  >
                    <MessageCircle size={14} />
                    <span>এই শাখায় ভর্তির তথ্য জানুন</span>
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Admission Info */}
        <section id="admission" className="space-y-6 scroll-mt-24">
          <div className="border-b-2 border-amber-500 pb-2.5">
            <h2 className="font-serif font-black text-2xl text-[var(--text-primary)] flex items-center gap-2">
              <ClipboardList size={22} className="text-amber-500" />
              <span>ভর্তি তথ্য ও প্রক্রিয়া</span>
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              সহজ ৩টি ধাপে আপনার সন্তানের ভর্তি কার্যক্রম সম্পন্ন করুন
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {admissionSteps.map((item) => (
              <div
                key={item.step}
                className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-5 space-y-3 shadow-xs"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-amber-500 text-slate-950 font-serif font-black text-sm">
                  {item.step}
                </span>
                <h3 className="font-serif font-bold text-base text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Required Docs & Scholarship Note */}
          <div className="bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-lg p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-sm text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                <HeartHandshake size={16} />
                <span>এতিম ও মেধাবী শিক্ষার্থীদের জন্য বিশেষ শিক্ষাবৃত্তি</span>
              </h4>
              <p className="text-xs text-emerald-800/80 dark:text-emerald-200/80 leading-relaxed">
                মানারাহ ফাউন্ডেশনের তত্ত্বাবধানে অসচ্ছল, এতিম ও মেধাবী শিক্ষার্থীদের জন্য আংশিক ও পূর্ণ বৃত্তির ব্যবস্থা রয়েছে।
              </p>
            </div>
            <Link
              href="/donate"
              className="shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2 rounded-md text-xs transition"
            >
              এতিম তহবিলে সহায়তা করুন
            </Link>
          </div>
        </section>

        {/* 3. Notice Board */}
        <section id="notices" className="space-y-6 scroll-mt-24">
          <div className="border-b-2 border-amber-500 pb-2.5 flex items-center justify-between">
            <div>
              <h2 className="font-serif font-black text-2xl text-[var(--text-primary)] flex items-center gap-2">
                <Bell size={22} className="text-amber-500" />
                <span>নোটিশ বোর্ড</span>
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                একাডেমির সর্বশেষ ভর্তি, পরীক্ষা ও জরুরি বিজ্ঞপ্তিসমূহ
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {academyNotices.map((notice) => (
              <div
                key={notice.id}
                className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-5 shadow-xs hover:border-amber-500/60 transition flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#0e3e4d]/10 dark:bg-amber-500/15 text-[#0e3e4d] dark:text-amber-300">
                      {notice.category}
                    </span>
                    {notice.isNew && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-600 dark:text-red-400">
                        নতুন
                      </span>
                    )}
                    <span className="text-[11px] text-[var(--text-secondary)] flex items-center gap-1 font-medium">
                      <Calendar size={12} />
                      {notice.date}
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-base text-[var(--text-primary)]">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {notice.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Contact & Campus Info */}
        <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <h3 className="font-serif font-black text-lg text-[var(--text-primary)]">
              একাডেমি ক্যাম্পাস ও যোগাযোগ
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-[var(--text-secondary)]">
              <span className="flex items-center gap-1.5">
                <MapPin size={15} className="text-emerald-600 shrink-0" />
                গড়েয়া রোড (মানারাহ ইসলামিক একাডেমি), ঠাকুরগাঁও, বাংলাদেশ
              </span>
              <span className="flex items-center gap-1.5">
                <Phone size={15} className="text-emerald-600 shrink-0" />
                হেল্পলাইন: {ACADEMY_PHONE_DISPLAY}
              </span>
            </div>
          </div>
          <a
            href={getAcademyWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold px-5 py-2.5 rounded-md text-xs transition shadow-xs"
          >
            <MessageCircle size={15} />
            <span>ভর্তির জন্য হোয়াটসঅ্যাপ করুন</span>
          </a>
        </section>
      </div>
    </div>
  );
}
