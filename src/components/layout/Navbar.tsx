"use client";

import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/constants/data";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-slate-900"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white shadow-brand">
            S
          </div>
          SQIF
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button as="a" href="#contact" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Sign In
          </Button>
          <Button as="a" href="#contact" variant="secondary" size="sm">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
