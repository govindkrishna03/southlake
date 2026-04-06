"use client";

import { Lexend_Deca } from "next/font/google";
import { useEffect, useState } from "react";
import Link from "next/link";

const lexend = Lexend_Deca({
  subsets: ["latin"],
  weight: "700",
});

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // 1. Handle Mounting to prevent Hydration Errors
  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const isNowDark = html.classList.toggle("dark");
    setDark(isNowDark);
    
    // Optional: Persist preference
    localStorage.setItem("theme", isNowDark ? "dark" : "light");
  };

  // Prevent rendering theme-specific UI until mounted
  if (!mounted) return null;

  return (
    <nav className="top-0 left-0 w-full z-50 py-2 md:py-5 transition-colors duration-300">
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 py-4">
        
        {/* Logo */}
        <Link href="/" className={`${lexend.className} text-2xl font-bold tracking-normal cursor-pointer`}>
          southlake.
        </Link>

        {/* Desktop Menu */}
        <div className={`${lexend.className} hidden md:flex items-center gap-12 lg:gap-20 text-lg`}>
          <Link href="/" className="transition hover:scale-105 hover:text-emerald-500">Home</Link>
          <Link href="/about-us" className="transition hover:scale-105 hover:text-emerald-500">About Us</Link>
          <Link href="/contact" className="transition hover:scale-105 hover:text-emerald-500">Contact</Link>
          
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full bg-[var(--foreground)]/5 hover:bg-[var(--foreground)]/10 transition-all"
            aria-label="Toggle Theme"
          >
            <img
              src="/dark-theme.svg"
              alt="theme"
              /* If background is black (dark mode), invert the black icon to white */
              className={`w-5 h-5 transition-transform duration-500 ${dark ? 'invert' : 'invert-0'} ${dark ? 'rotate-180' : 'rotate-0'}`}
            />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`${lexend.className} fixed inset-0 flex flex-col bg-[var(--background)]/90 backdrop-blur-2xl items-center justify-center gap-8 text-2xl transition-all duration-500 ${
            open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
          }`}
        >
          <button onClick={() => setOpen(false)} className="absolute top-10 right-10 text-3xl">✕</button>
          <Link onClick={() => setOpen(false)} href="/">Home</Link>
          <Link onClick={() => setOpen(false)} href="/about-us">About Us</Link>
          <Link onClick={() => setOpen(false)} href="/contact">Contact</Link>
        </div>

        {/* Mobile Hamburger/Toggle Group */}
        <div className="flex items-center gap-4 md:hidden">
            <button onClick={toggleTheme} className="p-2">
                <img src="/dark-theme.svg" className={`w-6 h-6 ${dark ? 'invert' : 'invert-0'}`} alt="theme" />
            </button>
            <button onClick={() => setOpen(!open)} className="text-3xl">
              {open ? "✕" : "☰"}
            </button>
        </div>
      </div>
    </nav>
  );
}