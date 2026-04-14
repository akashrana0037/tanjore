"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const WhatsAppOfficialIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.431 5.63 1.432h.006c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const slides = [
  {
    image: "/images/tanjore_ganesha.png",
    title: "Handcrafted 24K Gold Tanjore Ganesha",
    subtitle: "Experience the majestic beauty of authentic Thanjavur art for your spiritual threshold.",
  },
  {
    image: "/images/tanjore_durga.png",
    title: "Divine Goddess Durga Heritage Painting",
    subtitle: "Generational masterpieces imbued with traditional pigments and 22-carat gold leaves.",
  },
  {
    image: "/images/tanjore_elephant.png",
    title: "Royal Ceremonial Elephant Gold Art",
    subtitle: "Exquisite palace-style heritage art featuring pure gold and Jaipur stones.",
  },
  {
    image: "/images/tanjore_shiva.png",
    title: "Meditative Lord Shiva Tanjore Masterpiece",
    subtitle: "A rare and powerful depiction of the cosmic dancer in high-relief gold work.",
  },
  {
    image: "/images/tanjore_saraswati.png",
    title: "Goddess Saraswati Wisdom Painting",
    subtitle: "Preserving the sacred hymns of the divine feminine through centuries of Thanjavur tradition.",
  },
  {
    image: "/images/tanjore_radhakrishna.png",
    title: "Radha Krishna Eternal Love Gold Painting",
    subtitle: "Inspired by the palatial splendor of the Maratha and Nayaka royal courts.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ 
            opacity: 1, 
            scale: 1.1,
            x: current % 2 === 0 ? 20 : -20 
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 8, ease: "linear" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 z-20 flex items-center justify-center text-center text-white px-4">
        <div className="max-w-5xl">
          <motion.h1
            key={`title-${current}`}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-serif mb-6 md:mb-8 leading-tight px-4"
          >
            {slides[current].title.split(" ").map((word, i) => (
              <motion.span 
                key={i} 
                initial={{ opacity: 0, y: 50, rotateX: -45 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 1, ease: "easeOut" }}
                className={`inline-block mr-4 ${word === "Golden" ? "text-accent text-gold-shadow italic" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light opacity-90 mb-8 md:mb-12 tracking-wide font-serif italic px-6"
          >
            {slides[current].subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/gallery" className="w-full sm:w-auto relative group overflow-hidden bg-accent text-heritage-dark px-8 md:px-12 py-4 md:py-5 rounded-sm font-bold transition-all shadow-premium text-sm md:text-base">
              <span className="relative z-10">Explore the Gallery</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
            </Link>
            <a href="https://wa.me/919830715802" className="w-full sm:w-auto group border border-white/30 backdrop-blur-md text-white hover:border-green-500 hover:bg-green-500/10 px-8 md:px-12 py-4 md:py-5 rounded-sm font-bold transition-all flex items-center justify-center gap-3 text-sm md:text-base">
              <span className="text-green-500"><WhatsAppOfficialIcon /></span>
              WhatsApp Inquiry
            </a>
          </motion.div>
        </div>
      </div>

      <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all">
        <ChevronLeft size={32} />
      </button>
      <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all">
        <ChevronRight size={32} />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${current === i ? "bg-accent w-10" : "bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
