"use client";

import { motion } from "framer-motion";
import { Crown, Sparkles, Scissors, Shirt, Layers, Hand } from "lucide-react";

const services = [
  { name: "Bridal Makeup", icon: Crown, desc: "Flawless, long-lasting traditional and modern bridal looks." },
  { name: "Party Makeup", icon: Sparkles, desc: "Elegant and glamorous makeup for your special events." },
  { name: "Hairstyling", icon: Scissors, desc: "Professional hair styling, from classic buns to modern waves." },
  { name: "Saree Draping", icon: Shirt, desc: "Perfectly pinned, comfortable saree draping." },
  { name: "Saree Pre-Plating", icon: Layers, desc: "Convenient pre-pleated sarees for quick wearing." },
  { name: "Mehendi", icon: Hand, desc: "Intricate and beautiful mehendi designs." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Our Premium <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-foreground/70"
          >
            We provide a comprehensive range of luxury beauty services designed to make you look and feel your absolute best on your special day.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-[2rem] relative group overflow-hidden border border-black/5 hover:border-[var(--color-rose-gold)]/50 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-rose-gold)]/0 to-[var(--color-rose-gold)]/0 group-hover:from-[var(--color-rose-gold)]/5 group-hover:to-transparent transition-colors duration-500" />
              
              <div className="w-14 h-14 rounded-full bg-[var(--color-cream)] flex items-center justify-center mb-6 text-[var(--color-rose-gold)] shadow-sm group-hover:scale-110 transition-transform duration-500">
                <service.icon size={28} />
              </div>
              
              <h3 className="text-xl font-serif font-bold text-foreground mb-3 relative z-10">{service.name}</h3>
              <p className="text-foreground/70 font-light leading-relaxed relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
