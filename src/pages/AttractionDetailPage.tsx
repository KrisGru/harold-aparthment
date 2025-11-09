import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, ChevronLeft, ChevronRight, Home } from "lucide-react";
import { attractionsData } from "@/data/attractionsData";

export const AttractionDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [heroColorized, setHeroColorized] = useState(false);

  const attraction = attractionsData.find(a => a.id === id);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
    
    const timer = setTimeout(() => {
      setHeroColorized(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  if (!attraction) {
    return <div>Atrakcja nie znaleziona</div>;
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <div className={`relative h-[60vh] transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0">
          <img
            src={attraction.heroImage}
            alt={attraction.name}
            className={`w-full h-full object-cover brightness-50 transition-all duration-1000 ${
              heroColorized ? 'grayscale-0' : 'grayscale'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        </div>
        
        <div className="relative h-full flex flex-col justify-between pt-12 pb-12 px-6 max-w-7xl mx-auto">
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={20} />
              <span className="text-sm uppercase tracking-wider">Powrót</span>
            </button>

            <div className="flex items-center gap-2 text-white/80 mb-4">
              <MapPin size={18} />
              <span className="text-sm uppercase tracking-wider">{attraction.location}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-[0.2em] text-white mb-6">
              {attraction.name}
            </h1>
          </div>

          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="max-w-2xl">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6">
                <blockquote className="text-xl md:text-2xl font-light text-white leading-relaxed italic">
                  "{attraction.heroQuote}"
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="relative mb-24">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style={{ backgroundColor: attraction.accentColor }}></div>
          
          <div className="pt-12 pb-16">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6" 
                   style={{ backgroundColor: `${attraction.accentColor}15` }}>
                <Home size={28} style={{ color: attraction.accentColor }} />
              </div>
              <div className="text-xs text-black/40 uppercase tracking-[0.3em] font-light mb-2">
                Najbliższy apartament
              </div>
              <div className="text-3xl font-light mb-2" style={{ color: attraction.accentColor }}>
                {attraction.nearestApartment}
              </div>
              <div className="text-sm text-black/60">
                {attraction.apartmentDistance}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-black/10 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: attraction.accentColor }}>
                O Atrakcji
              </h2>
              <p className="text-black/70 leading-relaxed text-lg mb-4">{attraction.shortDescription}</p>
              <p className="text-black/70 leading-relaxed">{attraction.fullDescription}</p>
            </div>

            <div className="animate-fadeIn">
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: attraction.accentColor }}>
                Galeria
              </h2>
              <div className="space-y-6">
                <div className="relative group">
                  <img
                    src={attraction.images[selectedImage]}
                    alt={`${attraction.name} - Zdjęcie ${selectedImage + 1}`}
                    className="w-full h-[500px] object-cover brightness-90 group-hover:brightness-100 transition-all duration-500"
                  />
                  <button
                    onClick={() => setSelectedImage((selectedImage - 1 + attraction.images.length) % attraction.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-4 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => setSelectedImage((selectedImage + 1) % attraction.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-4 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {attraction.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`h-32 overflow-hidden transition-all duration-300 ${
                        selectedImage === idx ? "ring-2 scale-105" : "opacity-60 hover:opacity-100"
                      }`}
                      style={{ ringColor: attraction.accentColor }}
                    >
                      <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover brightness-90" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="text-white p-8" style={{ backgroundColor: attraction.accentColor }}>
                <h3 className="text-2xl font-light uppercase tracking-wider mb-4">Zarezerwuj pobyt</h3>
                <p className="text-white/90 text-sm mb-6 leading-relaxed">
                  Odkryj tę atrakcję mieszkając w naszym apartamencie zaledwie {attraction.apartmentDistance} stąd
                </p>
                <button
                  onClick={() => navigate("/#apartments")}
                  className="w-full bg-white px-6 py-4 text-sm uppercase tracking-wider hover:bg-white/90 transition-colors"
                  style={{ color: attraction.accentColor }}
                >
                  Zobacz apartamenty
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
