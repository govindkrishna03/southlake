"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import LampSection from "@/sections/LampSection";
import ServicesSection from "@/sections/ServicesSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // 1. Lock scrolling while loader is active
    if (showLoader) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }

    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2000);

    const removeTimer = setTimeout(() => {
      setShowLoader(false);
      // 2. Unlock scrolling once loader is removed
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      // Ensure we cleanup if component unmounts early
      document.body.style.overflow = "unset";
      document.documentElement.style.overflow = "unset";
    };
  }, [showLoader]);

  return (
    /* Removed overflow-y-scroll from main to allow the body to handle it naturally */
    <main className="relative min-h-screen">
      
      {/* 1. The Loader Layer */}
      {showLoader && (
        <div 
          /* Increased z-index to ensure it is above everything else */
          className={`fixed inset-0 z-[999] bg-black flex items-center justify-center transition-opacity duration-700 ease-in-out ${
            isFading ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Loader />
        </div>
      )}

      {/* 2. The Content Layer */}
      {/* Always render content but control visibility to prevent layout shifts */}
      <div className={`transition-opacity duration-1000 ${showLoader ? "opacity-0" : "opacity-100"}`}>
        {!showLoader && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Navbar />
            <HeroSection />
            <LampSection />
            <ServicesSection />
            <Footer />
          </div>
        )}
      </div>
    </main>
  );
}