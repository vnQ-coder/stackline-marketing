"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons/brand";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#050706]/85 backdrop-blur-xl border-[#1a2422]"
          : "bg-[#050706]/60 backdrop-blur-sm border-transparent"
      )}
    >
      <nav className="container-marketing flex items-center justify-between h-16 md:h-18">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-md bg-[#0d1110] border border-[#00ff88]/40 flex items-center justify-center shadow-[0_0_18px_rgba(0,255,136,0.18)]">
            <Terminal size={16} className="text-[#00ff88]" strokeWidth={2.5} />
          </div>
          <div className="flex items-center font-mono">
            <span className="text-[#3d5448] text-base font-semibold">[</span>
            <span className="font-bold text-[15px] text-[#d9f5e4] tracking-tight px-0.5">
              stackline
            </span>
            <span className="text-[#3d5448] text-base font-semibold">]</span>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3.5 py-2 text-[13px] text-[#6c8a7a] hover:text-[#d9f5e4] transition-colors rounded-md font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[13px] text-[#6c8a7a] hover:text-[#00ff88] transition-colors font-mono"
          >
            <GithubIcon size={14} />
            <span>14.2k</span>
          </a>
          <a
            href="#"
            className="text-[13px] text-[#6c8a7a] hover:text-[#d9f5e4] transition-colors font-medium"
          >
            Sign in
          </a>
          <Button size="sm">Self-host free</Button>
        </div>

        <button
          className="md:hidden text-[#6c8a7a] hover:text-[#00ff88] p-2 rounded-md hover:bg-[#00ff88]/[0.06] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-[#050706]/95 backdrop-blur-xl border-b border-[#1a2422] px-6 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm text-[#6c8a7a] hover:text-[#d9f5e4] font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href="#"
              className="text-sm text-[#6c8a7a] py-2 hover:text-[#d9f5e4] transition-colors"
            >
              Sign in
            </a>
            <Button size="sm" className="w-full">
              Self-host free
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
