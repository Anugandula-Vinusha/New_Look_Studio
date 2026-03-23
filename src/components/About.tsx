"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group"
        >
          <Image
            src="/images/about.png"
            alt="Shruthi - Certified Makeup Artist"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-brown)]/30 to-transparent pointer-events-none" />
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-[1px] w-12 bg-[var(--color-rose-gold)]"></span>
            <span className="text-[var(--color-rose-gold)] font-medium tracking-widest uppercase text-sm">About Shruthi</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-[1.2]">
            Certified by <span className="text-gradient">Alankar Academy</span>
          </h2>
          <p className="text-lg text-foreground/80 font-light leading-relaxed">
            Shruthi is a certified professional makeup artist trained at Alankar Academy, specializing in bridal transformations that enhance natural beauty while maintaining elegance and grace.
          </p>
          <p className="text-lg text-foreground/80 font-light leading-relaxed">
            With a passion for perfection and attention to detail, she ensures every bride feels confident, radiant, and unforgettable on her special day.
          </p>
          
          <div className="mt-8 pt-8 border-t border-[var(--color-rose-gold)]/20 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-3xl font-serif text-[var(--color-rose-gold)] mb-2">100+</h4>
              <p className="text-sm text-foreground/60">Happy Brides</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif text-[var(--color-rose-gold)] mb-2">5+</h4>
              <p className="text-sm text-foreground/60">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
