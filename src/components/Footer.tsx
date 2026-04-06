"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative bg-[var(--background)] text-[var(--foreground)] overflow-hidden mt-[150px] border-t border-[var(--foreground)]/5 transition-colors duration-500">
            
            {/* Subtle Grid Pattern (Engineering aesthetic) */}
            <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
                 style={{ backgroundImage: `radial-gradient(var(--foreground) 1px, transparent 1px)`, backgroundSize: '30px 30px' }} 
            />

            {/* Background Watermark - Adaptive Opacity */}
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none overflow-hidden">
                <h1 className="text-[18vw] justify-center items-center mb-20 font-bold text-[var(--foreground)] opacity-[0.03] leading-none select-none translate-y-1/4 tracking-tighter">
                    southlake.
                </h1>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start pb-16 border-b border-[var(--foreground)]/5">
                    
                    {/* Left Side: Contact/Status */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold tracking-tight mb-2">Need a hand?</h3>
                            <p className="opacity-60 max-w-sm leading-relaxed">
                                Our engineering team is ready to assist with your technical challenges. 
                                Reach out via <a href="mailto:devgov.company@gmail.com" className="text-emerald-500 dark:text-green-400 hover:underline transition-all">email</a>.
                            </p>
                        </div>
                        
                        {/* System Status Indicator */}
                        <div className="flex items-center gap-3 text-xs uppercase tracking-widest opacity-50">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Systems Operational
                        </div>
                    </div>

                    {/* Right Side: Terminal-style Input */}
                    <div className="relative group w-full lg:max-w-md lg:ml-auto">
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
                        
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const form = e.target as HTMLFormElement;
                                const message = (form.elements.namedItem('message') as HTMLInputElement).value;
                                if (!message.trim()) return;
                                window.location.href = `mailto:devgov.company@gmail.com?subject=Support&body=${encodeURIComponent(message)}`;
                            }}
                            className="relative flex items-center gap-2"
                        >
                            <input
                                name="message"
                                type="text"
                                placeholder="Query system..."
                                className="w-full bg-[var(--foreground)]/[0.03] border border-[var(--foreground)]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all font-mono text-sm"
                            />
                            <button
                                type="submit"
                                className="px-5 py-4 bg-[var(--foreground)] text-[var(--background)] font-bold rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap text-sm"
                            >
                                Execute
                            </button>
                        </form>
                        <p className="mt-4 text-[10px] opacity-40 uppercase tracking-[0.3em] ml-2 font-medium">
                            Response time avg: &lt; 24h
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 flex flex-col md:flex-row items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-50 font-medium gap-6">
                    <div className="flex items-center gap-6">
                        <p>© {new Date().getFullYear()} southlake.</p>
                        <Link href="/privacy" className="hover:text-emerald-500 transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-emerald-500 transition-colors">Terms</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-[var(--foreground)]/20" />
                        Built for Scale
                    </div>
                </div>
            </div>
        </footer>
    );
}