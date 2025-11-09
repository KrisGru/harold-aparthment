import React from "react";
import { Logo } from "@/components/Logo";
import { Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white text-black text-xs font-light tracking-[0.5px] leading-[14.4px] pb-5 px-[30px] md:text-[13px] md:leading-[26px] md:pb-10">
      <div className="max-w-[1350px] mx-auto px-[30px] border-t border-black/10 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Contact Us */}
          <div>
            <h4 className="text-lg uppercase tracking-wide mb-4">{t("footer.contactUs")}</h4>
            <p className="text-sm text-black/70">
              Sienna 104
              <br />
              33-318 Gródek nad Dunajcem
            </p>
            <p className="text-sm text-black/70 mt-2">
              T:{" "}
              <a href="tel://+48 18 888 85 00" className="text-black/80 hover:underline">
                +48 18 888 85 00
              </a>
              <br />
              E:{" "}
              <a href="mailto://recepcja@haroldapartments.com" className="text-black/80 hover:underline">
                recepcja@haroldapartments.com
              </a>
            </p>
            <div className="flex mt-4 gap-4">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-black/60 hover:text-black transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Logo with short description */}
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="text-sm text-black/70 mt-4 text-center md:text-left">
              {t("footer.description")}
            </p>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-lg uppercase tracking-wide mb-4">{t("footer.quickLinks")}</h4>
            <nav className="text-sm text-black/70 flex flex-col">
              <a href="/#apartments" className="hover:underline mb-2">{t("nav.apartments")}</a>
              <a href="/attractions/krakow" className="hover:underline mb-2">{t("nav.attractions")}</a>
              <a href="/#contact" className="hover:underline mb-2">{t("nav.contact")}</a>
              <a href="/#gallery" className="hover:underline mb-2">{t("nav.gallery")}</a>
              <a href="/polityka-prywatnosci" className="hover:underline mb-2">{t("footer.privacy")}</a>
              <a href="/regulamin" className="hover:underline mb-2">{t("footer.terms")}</a>
            </nav>
          </div>

          {/* Column 4: Booking Form (simplified placeholder) */}
          <div>
            <h4 className="text-lg uppercase tracking-wide mb-4">{t("footer.booking")}</h4>
            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder={t("footer.email.placeholder")}
                className="p-3 border border-black/10 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black"
              />
              <textarea
                placeholder={t("footer.message.placeholder")}
                rows={3}
                className="p-3 border border-black/10 bg-white text-black focus:outline-none focus:ring-1 focus:ring-black"
              ></textarea>
              <button
                type="submit"
                className="bg-black text-white px-[26px] py-[13px] text-sm uppercase tracking-wider hover:bg-black/90 transition-colors duration-300"
              >
                {t("footer.submit")}
              </button>
            </form>
          </div>
        </div>

        <div className="text-center mt-10 pt-5 border-t border-black/10">
          <p className="text-black/50 text-[10px] font-normal tracking-[1.5px] md:text-[11px]">
            <a href="https://zuu.works/" title="strony www dla hoteli" className="text-black/50 hover:text-black">
              Powered by{" "}
              <span className="text-black font-bold">
                ZUU
                <strong className="bg-rose-800 inline-block h-[4.5px] w-[4.5px] mx-[1.5px]"></strong>
                WORKS
              </span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
