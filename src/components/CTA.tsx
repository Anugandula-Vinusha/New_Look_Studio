"use client";

import { motion } from "framer-motion";
import { MessageCircle, PhoneCall } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 bg-[var(--color-rose-gold)] relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
        >
          Ready to Be the Bride of Your Dreams?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/90 text-xl font-light mb-10"
        >
          Limited bridal slots available each month. Book yours today.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.4 }}
           className="flex flex-wrap justify-center gap-4"
        >
          <a href="https://wa.me/918712216364" target="_blank" rel="noopener noreferrer" 
            className="flex items-center gap-2 bg-white text-[var(--color-deep-brown)] px-8 py-4 rounded-full font-bold hover:bg-[var(--color-cream)] transition-all hover:scale-105 shadow-xl">
            <MessageCircle size={20} />
            WhatsApp Now
          </a>
          <a href="tel:8712216364" 
            className="flex items-center gap-2 border border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all shadow-xl">
            <PhoneCall size={20} />
            Call: 8712216364
          </a>
        </motion.div>
      </div>
    </section>
  );
}
