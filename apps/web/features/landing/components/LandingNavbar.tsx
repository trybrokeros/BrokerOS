"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 px-4 sm:px-8 pt-4">
      <div className="max-w-6xl mx-auto backdrop-blur-md bg-white/85 border border-slate-200/80 rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-xs">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group text-decoration-none">
          <Image
            src="/brokeros-lockup-transparent.png"
            alt="BrokerOS"
            width={142}
            height={25}
            className="h-6 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
            priority
          />
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[var(--text-secondary)]">
          <a href="#sandbox" className="hover:text-[var(--brand-600)] transition-colors">
            Role Cockpit
          </a>
          <a href="#marketing" className="hover:text-[var(--brand-600)] transition-colors">
            Omnichannel Suite
          </a>
          <a href="#security" className="hover:text-[var(--brand-600)] transition-colors">
            Two Worlds
          </a>
          <a href="#pillars" className="hover:text-[var(--brand-600)] transition-colors">
            Architecture
          </a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[var(--brand-600)] hover:bg-[var(--brand-700)] shadow-sm hover:shadow-md transition-all active:scale-[0.96] press-effect"
          >
            <span>Launch Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </header>
  );
}
