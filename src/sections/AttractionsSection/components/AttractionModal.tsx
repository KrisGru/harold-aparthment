import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface AttractionModalProps {
  isOpen: boolean;
  onClose: () => void;
  location: {
    name: string;
    attractions: {
      name: string;
      info: string;
      images: string[];
    }[];
  };
}

export const AttractionModal: React.FC<AttractionModalProps> = ({ isOpen, onClose, location }) => {
  const [selectedAttraction, setSelectedAttraction] = useState<number>(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { t } = useLanguage();

  if (!isOpen) return null;

  const currentAttraction = location.attractions[selectedAttraction];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentAttraction.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentAttraction.images.length) % currentAttraction.images.length);
  };

  const selectAttraction = (index: number) => {
    setSelectedAttraction(index);
    setCurrentImageIndex(0);
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-[1050] flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white text-black w-full max-w-7xl h-[95vh] overflow-hidden flex flex-col">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 text-black/60 hover:text-black transition-colors z-20 bg-white/90 p-2"
        >
          <X size={28} />
        </button>
        
        <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
          {/* Image Gallery Section */}
          <div className="lg:w-3/5 relative bg-black">
            <img
              src={currentAttraction.images[currentImageIndex]}
              alt={currentAttraction.name}
              className="w-full h-full object-cover"
            />
            {currentAttraction.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 hover:bg-white transition-colors"
                >
                  <ChevronLeft size={24} className="text-black" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 hover:bg-white transition-colors"
                >
                  <ChevronRight size={24} className="text-black" />
                </button>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {currentAttraction.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 transition-all duration-300 ${
                        idx === currentImageIndex ? "w-8 bg-white" : "w-2 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          
          {/* Content Section */}
          <div className="lg:w-2/5 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-8 border-b border-black/10">
              <h3 className="text-3xl font-light uppercase tracking-[0.2em] mb-2">
                {location.name}
              </h3>
              <p className="text-sm text-black/60 uppercase tracking-wider">Atrakcje w pobliżu</p>
            </div>

            {/* Attraction Tabs */}
            <div className="border-b border-black/10 overflow-x-auto">
              <div className="flex">
                {location.attractions.map((attraction, index) => (
                  <button
                    key={index}
                    onClick={() => selectAttraction(index)}
                    className={`px-6 py-4 text-sm uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                      selectedAttraction === index
                        ? "bg-black text-white"
                        : "text-black/60 hover:text-black hover:bg-black/5"
                    }`}
                  >
                    {attraction.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto p-8">
              <h4 className="text-2xl font-light uppercase tracking-[0.15em] mb-6">
                {currentAttraction.name}
              </h4>
              <div className="prose prose-lg max-w-none">
                <p className="text-black/70 leading-relaxed whitespace-pre-line">
                  {currentAttraction.info}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
