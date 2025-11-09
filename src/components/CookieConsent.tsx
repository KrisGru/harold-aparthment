import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const consentGiven = localStorage.getItem("cookieConsentGiven");
    if (!consentGiven) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsentGiven", "true");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed text-white text-[11px] items-center bg-black/80 flex justify-center text-center z-[1011] bottom-0 inset-x-0">
      <div className="text-left p-[7.5px] relative w-full flex items-center justify-between max-w-4xl mx-auto">
        <span className="block leading-[11px] max-w-[80%] md:max-w-[90%]">
          {t("cookie.message")}{" "}
          <a
            href="/polityka-prywatnosci"
            className="underline text-white/80 hover:text-white"
          >
            {t("cookie.policy")}
          </a>
          .
        </span>
        <button
          onClick={handleAccept}
          name="accept-cookies"
          className="absolute items-center bg-white text-black flex h-10 justify-center w-10 mr-[15px] right-0 hover:bg-white/90 transition-colors"
        >
          {t("cookie.accept")}
        </button>
      </div>
    </div>
  );
};
