"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-foreground/70 font-light text-lg">
              Visit our studio or reach out to us for bookings and inquiries.
            </p>
          </div>

          <div className="flex flex-col gap-6 mt-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[var(--color-cream)] rounded-full flex items-center justify-center text-[var(--color-rose-gold)] shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg mb-1">Our Location</h4>
                <p className="text-foreground/70 leading-relaxed">Old Bus Stand, Nirmal, Telangana</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[var(--color-cream)] rounded-full flex items-center justify-center text-[var(--color-rose-gold)] shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg mb-1">Phone / WhatsApp</h4>
                <a href="tel:8712216364" className="text-foreground/70 hover:text-[var(--color-rose-gold)] transition-colors">8712216364</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[var(--color-cream)] rounded-full flex items-center justify-center text-[var(--color-rose-gold)] shrink-0">
                <Instagram size={24} />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg mb-1">Instagram</h4>
                <a href="https://instagram.com/shruthi_makeover_nirmal" target="_blank" rel="noopener noreferrer" className="text-foreground/70 hover:text-[var(--color-rose-gold)] transition-colors">
                  @shruthi_makeover_nirmal
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="h-[400px] w-full rounded-3xl overflow-hidden shadow-lg border border-black/5 flex items-center justify-center bg-gray-100"
        >
          {/* using standard iframe for Google Maps */}
          <iframe 
            src="https://maps.google.com/maps?q=Nirmal,+Telangana&t=&z=13&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
