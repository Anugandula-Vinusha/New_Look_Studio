"use client";

import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-deep-brown)] text-[var(--color-cream)] py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link href="#" className="font-serif text-2xl font-bold text-white block mb-2">
            Newlook
          </Link>
          <p className="text-white/60 font-light text-sm">
            Premium Bridal Studio by Shruthi. Enhancing your natural beauty.
          </p>
        </div>
        
        <div className="flex gap-4">
          <a href="https://wa.me/918712216364" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-rose-gold)] transition-colors hover:scale-110 active:scale-95 duration-300">
            <MessageCircle size={18} />
          </a>
          <a href="https://instagram.com/shruthi_makeover_nirmal" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-rose-gold)] transition-colors hover:scale-110 active:scale-95 duration-300">
            <Instagram size={18} />
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
        <p>&copy; {year} Newlook Makeup Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
