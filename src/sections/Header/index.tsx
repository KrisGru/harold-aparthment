import React, { useState } from "react";
import { HeaderTop } from "@/sections/Header/components/HeaderTop";
import { HamburgerMenuModal } from "@/components/HamburgerMenuModal";

export const Header = () => {
  const [isHamburgerMenuOpen, setIsHamburgerMenuOpen] = useState(false);

  const handleHamburgerClick = () => {
    setIsHamburgerMenuOpen(true);
  };

  const handleCloseHamburgerMenu = () => {
    setIsHamburgerMenuOpen(false);
  };

  return (
    <section className="fixed text-white items-center flex flex-col h-[78px] justify-center w-full z-[1020] left-0 top-0">
      <div className="items-stretch flex flex-col h-full justify-center w-full">
        <HeaderTop onHamburgerClick={handleHamburgerClick} />
      </div>
      <HamburgerMenuModal isOpen={isHamburgerMenuOpen} onClose={handleCloseHamburgerMenu} />
    </section>
  );
};
