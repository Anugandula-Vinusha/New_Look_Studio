"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/images/tradition-6.jpeg",
  "/images/tradition-2.jpeg",
  "/images/tradition-3.jpeg",
  "/images/tradition-4.jpeg",
];

export default function ParallaxHover() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000); // 5 seconds per slide
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="py-24 bg-white relative overflow-hidden flex justify-center items-center">
      <div className="max-w-6xl mx-auto px-6 w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-12"
        >
          Elevating <span className="text-gradient">Tradition</span>
        </motion.h2>

        <div className="relative w-full aspect-[4/5] md:aspect-[21/9] rounded-[2rem] overflow-hidden shadow-2xl group border border-black/5 bg-gray-100">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -50, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full z-0 overflow-hidden"
            >
              {/* Inner continuous zoom for 'Ken Burns' effect */}
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: 1.15 }}
                transition={{ duration: 8, ease: "linear" }}
                className="relative w-full h-full"
              >
                <Image
                  src={images[currentIndex]}
                  alt={`Elevating Tradition Slide ${currentIndex + 1}`}
                  fill
                  priority={currentIndex === 0}
                  className="object-cover object-[center_15%]"
                  sizes="(max-width: 768px) 100vw, 80vw"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Gradient Overlay & Text overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors duration-500 z-10 flex flex-col items-center justify-end pb-12 sm:pb-16 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white text-center p-6 max-w-lg"
            >
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 tracking-wide">Timeless Elegance</h3>
              <p className="font-light text-white/90 text-sm md:text-base leading-relaxed">
                Every fold, every drape, perfected for your special day. Redefining cultural beauty with modern artistry.
              </p>
            </motion.div>
          </div>

          {/* Interactive Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full z-20 transition-all opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white p-3 rounded-full z-20 transition-all opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0"
            aria-label="Next Slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-white w-8 shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "bg-white/40 hover:bg-white/70 w-2"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
