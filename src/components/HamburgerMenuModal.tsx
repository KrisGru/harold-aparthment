import React from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

interface HamburgerMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HamburgerMenuModal: React.FC<HamburgerMenuModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  if (!isOpen) return null;

  const menuItems = [
    { name: t("nav.apartments"), href: "/#apartments" },
    { name: t("nav.attractions"), href: "/attractions/krakow" }, // Link to Krakow attractions as default
    { name: t("nav.contact"), href: "/#contact" }, // Assuming a contact section on homepage
    { name: t("nav.gallery"), href: "/#gallery" }, // Assuming a gallery section on homepage
  ];

  const handleNavigation = (href: string) => {
    onClose();
    navigate(href);
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-[1040] flex items-center justify-center p-6 animate-fadeIn">
      <button 
        onClick={onClose} 
        className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10"
      >
        <X size={28} />
      </button>
      <div className="grid grid-cols-1 gap-4 max-w-md w-full">
        {menuItems.map((item, index) => (
          <button 
            key={index} 
            onClick={() => handleNavigation(item.href)}
            className="relative block group overflow-hidden bg-white/5 hover:bg-white/10 transition-colors duration-300 p-6 text-center"
          >
            <span className="text-white text-2xl font-light uppercase tracking-widest group-hover:text-white/80 transition-colors duration-300">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
