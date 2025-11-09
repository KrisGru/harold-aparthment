import React from "react";

export const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="text-4xl">🐸</div>
      <div className="flex flex-col">
        <span className="text-xl font-light tracking-[0.3em] uppercase text-white font-sans">
          Harold
        </span>
        <span className="text-xs font-light tracking-[0.2em] uppercase text-white/70 font-sans">
          Apartments
        </span>
      </div>
    </div>
  );
};
