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
