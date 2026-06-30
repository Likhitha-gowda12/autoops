"use client";

import { useEffect, useState } from "react";

const links = ["Platform", "Solutions", "Enterprise", "Pricing", "Docs"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg shadow-black/30" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-neon to-cyan shadow-[0_0_12px_2px_rgba(59,130,246,0.8)]" />
          AutoOps AI
        </div>
        <div className="hidden gap-8 text-sm font-medium text-gray-300 md:flex">
          {links.map((link) => (
            <a key={link} href="#" className="transition hover:text-white">
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href="#" className="text-sm font-medium text-gray-300 transition hover:text-white">
            Login
          </a>
          <a
            href="#cta"
            className="rounded-full bg-gradient-to-r from-neon to-electric px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
          >
            Start Free
          </a>
        </div>
      </nav>
    </header>
  );
}
