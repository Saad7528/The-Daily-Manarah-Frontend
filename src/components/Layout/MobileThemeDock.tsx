"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/Providers/ThemeProvider";
import { Sun, Moon, ChevronRight } from "lucide-react";

export function MobileThemeDock() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleScroll = () => {
      if (isOpen) setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  return (
    <aside
      ref={dockRef}
      aria-label="Theme Selector"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[999] md:hidden select-none pointer-events-auto"
    >
      {/* 1. COLLAPSED DOCKED TAB (Hugs the exact right edge of screen) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          title="থিম পরিবর্তন করুন"
          aria-label="Open Theme Selector"
          className="flex items-center justify-center w-8 h-10 rounded-l-xl bg-[var(--bg-card)]/95 backdrop-blur-md border-l border-y border-[var(--border-color)] shadow-2xl text-[var(--accent-color)] hover:scale-105 active:scale-95 transition-all"
        >
          {theme === "dark" ? (
            <Moon size={16} className="text-amber-400" />
          ) : (
            <Sun size={16} className="text-amber-500" />
          )}
        </button>
      )}

      {/* 2. SLIDE-OUT PANEL (Slides in from the right edge) */}
      {isOpen && (
        <div className="flex items-center gap-1.5 p-1.5 rounded-l-2xl bg-[var(--bg-card)]/95 backdrop-blur-md border-l border-y border-[var(--border-color)] shadow-2xl animate-in slide-in-from-right duration-200">
          {/* Light Mode Button */}
          <button
            onClick={() => {
              setTheme("light");
              setIsOpen(false);
            }}
            title="লাইট মোড"
            aria-label="Light Mode"
            className={`p-2 rounded-xl transition-all ${
              theme === "light"
                ? "bg-amber-500 text-slate-950 shadow-md font-bold scale-105"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-input)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Sun size={16} />
          </button>

          {/* Dark Mode Button */}
          <button
            onClick={() => {
              setTheme("dark");
              setIsOpen(false);
            }}
            title="ডার্ক মোড"
            aria-label="Dark Mode"
            className={`p-2 rounded-xl transition-all ${
              theme === "dark"
                ? "bg-slate-900 text-amber-400 shadow-md font-bold scale-105"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-input)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Moon size={16} />
          </button>

          {/* Close Trigger */}
          <button
            onClick={() => setIsOpen(false)}
            title="বন্ধ করুন"
            aria-label="Close Selector"
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </aside>
  );
}
