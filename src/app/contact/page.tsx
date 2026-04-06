"use client";

import React from "react";
import { motion } from "motion/react";
import { Keyboard } from "@/components/ui/keyboard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen transition-colors duration-500">
      <Navbar />

      <main className=" mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Copy & Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-emerald-500 dark:text-green-400 font-mono text-sm uppercase tracking-[0.3em] mb-4">
              // Initialize Communication
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
              Let's build <br /> 
              <span className="opacity-40">something resilient.</span>
            </h1>
            
            <p className="text-lg opacity-60 mb-10 max-w-md leading-relaxed">
              Have a technical challenge or a system that needs scaling? 
              Drop us a message and our engineering team will get back to you.
            </p>

            <form className="space-y-4 max-w-md">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="bg-[var(--foreground)]/[0.03] border border-[var(--foreground)]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-sm font-mono"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-[var(--foreground)]/[0.03] border border-[var(--foreground)]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-sm font-mono"
                />
              </div>
              <textarea 
                placeholder="Describe your architecture or query..." 
                rows={4}
                className="w-full bg-[var(--foreground)]/[0.03] border border-[var(--foreground)]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-sm font-mono"
              />
              <button className="w-full py-4 bg-[var(--foreground)] text-[var(--background)] font-bold rounded-xl hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* RIGHT SIDE: The Keyboard */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Background Glow to make the keyboard pop */}
            <div className="absolute inset-0 bg-emerald-500/5 dark:bg-green-500/10 blur-[100px] rounded-full" />
            
            <div className="relative z-10 w-full transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700">
               <Keyboard enableSound />
            </div>

            {/* Decorative "Input" Label */}
            <div className="absolute -bottom-10 right-0 font-mono text-[10px] opacity-30 uppercase tracking-widest">
              Input Device: Detected [HID-04]
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}