import React from "react";
import { Menu } from "lucide-react";

interface HamburgerIconProps {
  onClick: () => void;
}

export const HamburgerIcon: React.FC<HamburgerIconProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="text-white hover:text-white/70 transition-colors"
    >
      <Menu size={24} />
    </button>
  );
};
