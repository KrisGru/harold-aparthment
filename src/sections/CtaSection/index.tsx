import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export const CtaSection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="relative text-white box-border py-[120px] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80" 
          alt="CTA Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>
      
      <div className="relative z-10 flex flex-col h-full justify-center max-w-[1350px] w-full mx-auto px-[30px] text-center">
        <h3 className="text-[32px] font-light tracking-[0.2em] leading-[38px] uppercase mx-auto md:text-[48px] md:tracking-[0.3em] md:leading-[56px] mb-6">
          {t("cta.title")}
        </h3>
        <p className="text-lg font-light max-w-2xl mx-auto mt-4 leading-relaxed text-white/90">
          {t("cta.description")}
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#apartments"
            className="inline-block text-black text-[13px] font-light bg-white px-[40px] py-[16px] hover:bg-white/90 transition-all duration-300 uppercase tracking-wider"
          >
            {t("nav.book")}
          </a>
          <a
            href="#contact"
            className="inline-block text-white text-[13px] font-light border-2 border-white px-[40px] py-[14px] hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider"
          >
            {t("nav.contact")}
          </a>
        </div>
      </div>
    </section>
  );
};
