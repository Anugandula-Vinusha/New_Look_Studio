"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, Sparkles, Home } from "lucide-react";

const reasons = [
  { title: "Premium Products", desc: "We use only high-end, luxury makeup brands for a flawless finish.", icon: Sparkles },
  { title: "Long-lasting Makeup", desc: "Techniques ensuring your makeup stays fresh from morning till night.", icon: Clock },
  { title: "Bridal Expertise", desc: "Specialized in diverse traditional and contemporary bridal looks.", icon: CheckCircle2 },
  { title: "Home Service Available", desc: "We bring the luxury studio experience directly to your venue.", icon: Home },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[var(--color-cream)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:w-1/3"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
            Why Choose <br/><span className="text-gradient">Newlook</span>
          </h2>
          <p className="text-foreground/70 font-light leading-relaxed mb-8">
            Your wedding day deserves nothing less than perfection. We combine expertise, premium products, and passion to deliver an unforgettable experience.
          </p>
        </motion.div>

        {/* Right Grid */}
        <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-black/5"
            >
              <div className="w-12 h-12 bg-[var(--color-blush-pink)]/30 rounded-full flex items-center justify-center text-[var(--color-rose-gold)] mb-6">
                <reason.icon size={24} />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-3">{reason.title}</h3>
              <p className="text-foreground/70 font-light text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
