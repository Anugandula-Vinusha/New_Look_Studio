"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-[var(--color-cream)]">
      {/* Background glow overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-blush-pink)]/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 relative z-10 w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 justify-center pb-12 md:pb-32 pt-32"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1]"
          >
            Be the Bride You’ve <span className="text-gradient">Always Dreamed Of</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-foreground/80 md:text-xl font-light max-w-[480px]"
          >
            Experience premium bridal makeup with flawless, long-lasting looks designed to enhance your natural beauty.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-4 mt-4"
          >
            <a href="https://wa.me/918712216364" target="_blank" rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-[var(--color-deep-brown)] text-[var(--color-cream)] px-8 py-4 rounded-full font-medium hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[var(--color-deep-brown)]/20">
              <MessageCircle size={20} />
              Book Bridal Slot
            </a>
            <a href="#gallery"
              className="group flex items-center gap-2 bg-white text-foreground px-8 py-4 rounded-full font-medium border border-[var(--color-rose-gold-light)] hover:border-[var(--color-rose-gold)] transition-all hover:bg-white/80 shadow-sm">
              View Gallery
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          className="relative w-full h-[80vh] md:h-[110vh] flex items-center justify-center pointer-events-none"
        >
          {/* Subtle background glow for the transparent image to stand out */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[var(--color-rose-gold-light)]/40 blur-[80px] rounded-full" />
          
          <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
            <Image
              src="/images/hero_sec.png"
              alt="Beautiful Indian Bride"
              fill
              priority
              className="object-contain object-center drop-shadow-[0_15px_30px_rgba(0,0,0,0.2)] scale-[1.3] md:scale-[1.6] -translate-x-8 md:-translate-x-16 transition-transform duration-700 hover:scale-[1.4] md:hover:scale-[1.65]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
