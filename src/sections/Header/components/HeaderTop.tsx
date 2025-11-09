import React from "react";
import { Logo } from "@/components/Logo";
import { LanguageSelector } from "@/components/LanguageSelector";
import { HamburgerIcon } from "@/components/HamburgerIcon"; // Import HamburgerIcon
import { Instagram, Facebook } from "lucide-react";

interface HeaderTopProps {
  onHamburgerClick: () => void;
}

export const HeaderTop: React.FC<HeaderTopProps> = ({ onHamburgerClick }) => {
  return (
    <div className="box-border flex justify-between items-center p-6 w-full">
      <HamburgerIcon onClick={onHamburgerClick} /> {/* Use HamburgerIcon component */}

      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Logo />
      </div>

      <div className="flex items-center gap-6">
        <a 
          href="https://www.instagram.com/" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 hover:text-white transition-colors hidden md:block"
        >
          <Instagram size={20} />
        </a>
        <a 
          href="https://www.facebook.com/" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 hover:text-white transition-colors hidden md:block"
        >
          <Facebook size={20} />
        </a>
        
        <LanguageSelector />
        
        <a
          href="#apartments"
          className="text-white text-xs uppercase tracking-widest border border-white/30 px-6 py-2 hover:bg-white hover:text-black transition-all duration-300"
        >
          Book
        </a>
      </div>
    </div>
  );
};
