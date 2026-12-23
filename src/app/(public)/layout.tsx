import React from "react";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { MobileThemeDock } from "@/components/Layout/MobileThemeDock";
import { MobileBottomNav } from "@/components/Layout/MobileBottomNav";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      {/* Global Public News Header with News Categories & Core Pillars */}
      <Header />

      {/* Main Public Content Area */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Global Mobile Floating Slide-Out Theme Dock */}
      <MobileThemeDock />

      {/* Global Public News Footer with Editorial Info & Quick Links */}
      <Footer />

      {/* Mobile Lightweight Sticky Bottom Navigation Bar */}
      <MobileBottomNav />
    </div>
  );
}
