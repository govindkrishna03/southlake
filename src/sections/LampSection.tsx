"use client";

import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export default function LampSection() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mt-8 bg-gradient-to-br  text-center text-3xl md:text-6xl font-semibold tracking-tight"
      >
        Building systems that scale <br />
        with trust and security
      </motion.h1>

      <p className="mt-6 text-gray-400 text-center max-w-xl">
        We design resilient, secure, and scalable architectures for modern digital systems.
      </p>
    </LampContainer>
  );
}