"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Priya R.", role: "Bride", text: "Shruthi made me feel like an absolute queen. The makeup was so natural yet glamorous, and it lasted all night without a single touch-up!" },
  { name: "Sneha M.", role: "Bride", text: "I was nervous about my bridal makeup, but she understood exactly what I wanted. Such a professional and calming presence." },
  { name: "Anjali K.", role: "Event Client", text: "The premium products used really make a difference. My skin felt amazing, and everyone complimented my look." }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            Love from our <span className="text-gradient">Brides</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl relative border border-black/5"
            >
              <div className="flex gap-1 text-[var(--color-gold-accent)] mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-foreground/80 font-serif leading-relaxed italic mb-8">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 border-t border-black/5 pt-6">
                <div className="w-12 h-12 bg-[var(--color-rose-gold-light)] rounded-full flex items-center justify-center text-white font-serif text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-sm text-[var(--color-rose-gold)]">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
