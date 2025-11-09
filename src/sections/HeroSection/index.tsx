import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&q=80",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80",
];

export const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToApartments = () => {
    const apartmentsSection = document.getElementById('apartments');
    if (apartmentsSection) {
      apartmentsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative text-black bg-white box-border z-[1010] h-screen w-full overflow-hidden">
      {heroImages.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentImageIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
        >
          <img 
            src={src} 
            alt={`Hero ${index + 1}`}
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      ))}
      
      <div className="absolute inset-0 flex items-center justify-center z-[1020]">
        <div className="text-center px-6 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-light tracking-[0.3em] uppercase mb-8 text-white">
            {t("hero.title")}
          </h1>
          <div className="h-px w-32 bg-white/50 mx-auto mb-8"></div>
          <p className="text-lg md:text-xl font-light tracking-[0.2em] uppercase text-white/90">
            {t("hero.subtitle")}
          </p>
        </div>
      </div>

      <button 
        onClick={scrollToApartments}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-[1020] flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer group"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={24} className="animate-bounce" />
      </button>
    </section>
  );
};
