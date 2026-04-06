"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import Footer from "@/components/Footer"; // Assuming you want the footer here too

export default function AboutPage() {
  const pillars = [
    {
      title: "Reliability",
      desc: "Systems designed for 99.99% uptime, ensuring your core business never pauses.",
      code: "status: 200 OK"
    },
    {
      title: "Scalability",
      desc: "Architectures that grow with your user base, from 100 to 100 million.",
      code: "nodes: auto-scale"
    },
    {
      title: "Security",
      desc: "Zero-trust protocols and end-to-end encryption integrated at the root level.",
      code: "encrypt: aes-256"
    }
  ];

  return (
    <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen transition-colors duration-500 overflow-x-hidden">
      
      {/* Navbar - Ensure it's fixed in the component itself */}
      <Navbar />

      {/* Hero Section - Added pt-32 to clear the fixed navbar */}
      <section className="w-full mx-auto px-6 md:px-12 lg:px-20 pt-32 md:pt-48 mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h2 className="text-emerald-500 dark:text-green-400 font-mono text-sm uppercase tracking-[0.3em] mb-6">
            // Our Mission
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-10 leading-[0.9]">
            Architecting the <br /> 
            <span className="opacity-30">digital backbone.</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl opacity-70 leading-relaxed max-w-2xl">
            Southlake was founded on the principle that digital systems should be as 
            resilient as physical infrastructure. We don't just build apps; we engineer 
            environments where data flows securely and growth is limitless.
          </p>
        </motion.div>
      </section>

      {/* Core Pillars Grid - Matching standard padding */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.02] hover:border-emerald-500/30 transition-all group flex flex-col justify-between min-h-[280px]"
            >
              <div>
                <div className="font-mono text-[10px] opacity-30 mb-8 uppercase tracking-widest">
                  {pillar.code}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{pillar.title}</h3>
                <p className="opacity-60 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
              <div className="mt-8 h-1 w-0 bg-emerald-500 dark:bg-green-400 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Southlake Tech Section */}
      <section className=" py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">
              Built by engineers, <br className="hidden md:block"/>for engineers.
            </h2>
            <p className="opacity-70 mb-10 leading-relaxed text-lg">
              We understand the complexity of modern stack requirements. Our team 
              specializes in bridge-building between legacy reliability and 
              cutting-edge cloud-native performance.
            </p>
            <ul className="space-y-5">
              {['Distributed Systems', 'Cloud-Native Architecture', 'DevSecOps Strategy'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-md font-medium">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Visual Element: Styled Code Block */}
          <div className="order-1 lg:order-2 relative aspect-square lg:aspect-video bg-[var(--background)] border border-[var(--foreground)]/10 rounded-2xl p-6 md:p-10 font-mono text-xs md:text-sm overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500">
            <div className="flex gap-2 mb-8">
              <div className="w-3 h-3 rounded-full bg-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500/30" />
            </div>
            <div className="space-y-3 opacity-60">
              <p className="text-emerald-500">class SouthlakeProvider {"{"}</p>
              <p className="pl-4">private readonly security: AES256;</p>
              <p className="pl-4">public async deploy(cluster: Region) {"{"}</p>
              <p className="pl-8 text-blue-400 dark:text-blue-300">await this.validate(cluster);</p>
              <p className="pl-8 text-blue-400 dark:text-blue-300">return this.scaleUp();</p>
              <p className="pl-4">{"}"}</p>
              <p className="text-emerald-500">{"}"}</p>
            </div>
            {/* Ambient Glow */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}