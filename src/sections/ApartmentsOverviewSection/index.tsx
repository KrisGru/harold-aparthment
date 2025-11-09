import React, { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import { MapPin, Users, Bed, ArrowRight, Star } from "lucide-react";

export const ApartmentsOverviewSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    const scrollToApartment = sessionStorage.getItem('scrollToApartment');
    if (scrollToApartment) {
      setTimeout(() => {
        const apartmentElement = document.getElementById(`apartment-${scrollToApartment}`);
        if (apartmentElement) {
          apartmentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        sessionStorage.removeItem('scrollToApartment');
      }, 300);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = document.querySelectorAll('.apartment-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);
  
  const apartments = [
    {
      id: "krakow1",
      imageSrc: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80",
      hoverImageSrc: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      title: "Apartament Kraków Centrum",
      location: "Kraków, Stare Miasto",
      description: "Elegancki apartament w prestiżowej lokalizacji, zaledwie kilka minut spacerem od Rynku Głównego. Oferuje nowoczesne wnętrza z wysokiej jakości wykończeniem, w pełni wyposażoną kuchnię oraz przestronny salon z wyjściem na balkon. Dwie sypialnie zapewniają komfortowy wypoczynek dla maksymalnie 4 osób. Idealne miejsce dla rodzin i grup przyjaciół pragnących odkrywać uroki Krakowa.",
      bedrooms: "2 sypialnie",
      guests: "4 gości",
      price: "300",
      features: ["Balkon z widokiem", "Parking prywatny", "Premium wyposażenie"],
      rating: 4.9,
      accentColor: "#C9A961",
    },
    {
      id: "krakow2",
      imageSrc: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80",
      hoverImageSrc: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      title: "Apartament Kraków Kazimierz",
      location: "Kraków, Kazimierz",
      description: "Urokliwy apartament w samym sercu Kazimierza, historycznej dzielnicy żydowskiej Krakowa. Znajduje się w odnowionej kamienicy z XIX wieku, oferując nowoczesny komfort w historycznym otoczeniu. Idealny dla par szukających autentycznego doświadczenia i bliskości do najlepszych restauracji, kawiarni i klubów w mieście.",
      bedrooms: "1 sypialnia",
      guests: "2 gości",
      price: "250",
      features: ["Historyczna kamienica", "Centrum dzielnicy", "Stylowe wnętrze"],
      rating: 4.8,
      accentColor: "#8B6F47",
    },
    {
      id: "wieliczka",
      imageSrc: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&q=80",
      hoverImageSrc: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      title: "Apartament Wieliczka Solna",
      location: "Wieliczka",
      description: "Przestronny apartament rodzinny w spokojnej okolicy Wieliczki, zaledwie 10 minut spacerem od słynnej Kopalni Soli. Oferuje trzy sypialnie, duży salon z jadalnią oraz prywatny ogród z placem zabaw dla dzieci. Idealne miejsce dla rodzin pragnących połączyć zwiedzanie z relaksem w zielonej okolicy.",
      bedrooms: "3 sypialnie",
      guests: "6 gości",
      price: "400",
      features: ["Prywatny ogród", "Plac zabaw", "Blisko Kopalni Soli"],
      rating: 5.0,
      accentColor: "#7A9B9E",
    },
  ];

  const handleApartmentClick = (apartmentId: string) => {
    navigate(`/apartment/${apartmentId}`);
  };

  return (
    <section id="apartments" className="relative text-black py-[140px] md:py-[180px] overflow-hidden bg-white">
      <div className="max-w-[1800px] mx-auto px-[30px] md:px-[80px] relative z-10">
        {/* Header */}
        <div className="text-center mb-32">
          <span className="text-xs uppercase tracking-[0.4em] text-black/30 font-light block mb-8">
            Premium Collection
          </span>
          
          <h3 className="text-5xl md:text-7xl font-light uppercase tracking-[0.25em] mb-6">
            {t("apartments.title")}
          </h3>
          
          <div className="w-16 h-px bg-black/20 mx-auto mb-8"></div>
          
          <p className="text-base text-black/50 mx-auto leading-relaxed font-light">
            {t("apartments.description")}
          </p>
        </div>

        {/* Apartments List */}
        <div className="space-y-40">
          {apartments.map((apartment, index) => {
            const isHovered = hoveredCard === apartment.id;
            const titleChars = apartment.title.split('');
            const animationDuration = 700;
            const charDelay = animationDuration / titleChars.length;

            return (
              <div
                key={apartment.id}
                id={`apartment-${apartment.id}`}
                data-index={index}
                className={`apartment-card relative transition-all duration-1000 ease-out ${
                  visibleCards.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredCard(apartment.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Main Container for the card */}
                <div 
                  className="relative h-[500px] md:h-[700px] overflow-hidden group cursor-pointer"
                  onClick={() => handleApartmentClick(apartment.id)}
                >
                  {/* Desktop Animation Layers - hidden on mobile */}
                  <div className="hidden md:block">
                    {/* Warstwa 2: Kontener 100% ze zdjęciem 50% wewnątrz */}
                    <div 
                      className="absolute top-0 bottom-0 w-full z-5"
                      style={{
                        left: isHovered ? 0 : '-100%',
                        transition: 'left 1s ease-in-out'
                      }}
                    >
                      <div className="absolute top-0 bottom-0 w-[50%] left-[50%]">
                        <img
                          src={apartment.hoverImageSrc}
                          alt={`${apartment.title} - Layer 2`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60"></div>
                      </div>
                    </div>

                    {/* Warstwa 1: Kontener 100% z białym tłem 50% wewnątrz */}
                    <div 
                      className="absolute top-0 bottom-0 w-[50%] z-10"
                      style={{
                        left: isHovered ? 0 : '-50%',
                        transition: 'left 0.8s ease-in-out'
                      }}
                    >
                      <div className="absolute top-0 bottom-0 w-full bg-white left-0"></div>
                    </div>

                    {/* Główne zdjęcie (Full width) - przesuwa się w prawo (1s) */}
                    <div 
                      className="absolute inset-0 w-full z-15"
                      style={{
                        left: isHovered ? '100%' : 0,
                        transition: 'left 1s ease-in-out'
                      }}
                    >
                      <img
                        src={apartment.imageSrc}
                        alt={apartment.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all duration-700"></div>
                    </div>
                  </div>

                  {/* Mobile - Simple image, no animation */}
                  <div className="md:hidden absolute inset-0 w-full z-15">
                    <img
                      src={apartment.imageSrc}
                      alt={apartment.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                  </div>

                  {/* Content Overlay - Repositioned to avoid overlap */}
                  <div 
                    className="absolute inset-0 z-20 p-6 md:p-8 flex flex-col text-white pointer-events-none"
                  >
                    {/* Top Section */}
                    <div className="pointer-events-auto">
                      {/* Title Section - Top Left */}
                      <div className="max-w-[90%] md:max-w-[50%]">
                        {/* Number Badge */}
                        <div className="inline-flex items-center gap-3 mb-4">
                          <div 
                            className="px-4 py-2 md:px-6 md:py-3 transition-colors duration-700"
                            style={{ 
                              backgroundColor: isHovered ? apartment.accentColor : 'transparent',
                              border: `2px solid ${apartment.accentColor}`
                            }}
                          >
                            <span 
                              className="text-xl md:text-3xl font-light tracking-[0.3em] transition-colors duration-700"
                              style={{ color: isHovered ? 'white' : apartment.accentColor }}
                            >
                              0{index + 1}
                            </span>
                          </div>
                          <div 
                            className="h-px w-12 md:w-20 transition-colors duration-700"
                            style={{ backgroundColor: apartment.accentColor }}
                          ></div>
                        </div>

                        {/* Title */}
                        <h4 className="text-2xl md:text-3xl lg:text-4xl font-light uppercase tracking-[0.12em] leading-[1.2] mb-3">
                          {titleChars.map((char, charIndex) => (
                            <span
                              key={charIndex}
                              className="transition-colors duration-700 ease-out"
                              style={{
                                color: isHovered ? 'black' : 'white',
                                transitionDelay: isHovered ? `${charIndex * charDelay}ms` : `${(titleChars.length - 1 - charIndex) * charDelay}ms`
                              }}
                            >
                              {char}
                            </span>
                          ))}
                        </h4>

                        {/* Location */}
                        <div className="flex items-center gap-2">
                          <MapPin 
                            size={14} 
                            className="transition-colors duration-700"
                            style={{ color: isHovered ? apartment.accentColor : 'white' }}
                          />
                          <span 
                            className="text-xs md:text-sm uppercase tracking-wider font-light transition-colors duration-700"
                            style={{ color: isHovered ? 'black' : 'white' }}
                          >
                            {apartment.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Middle Section - Description (centered vertically, left-aligned text) */}
                    <div className="flex-grow flex items-center justify-start pointer-events-none">
                      <div 
                        className="hidden md:block overflow-hidden transition-all duration-700 max-w-[40%]"
                        style={{
                          maxHeight: isHovered ? '300px' : '0',
                          opacity: isHovered ? 1 : 0
                        }}
                      >
                        <p 
                          className="text-sm leading-relaxed font-light transition-colors duration-700 text-left"
                          style={{ color: isHovered ? 'black' : 'white' }}
                        >
                          {apartment.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Section - Info Cards */}
                    <div className="pointer-events-auto">
                      <div className="flex flex-wrap gap-3 md:gap-4 mb-4">
                        {/* Bedrooms Card */}
                        <div 
                          className="px-4 py-3 md:px-6 md:py-4 backdrop-blur-sm transition-colors duration-700 border"
                          style={{ 
                            backgroundColor: isHovered ? `${apartment.accentColor}20` : `${apartment.accentColor}30`,
                            borderColor: isHovered ? `${apartment.accentColor}40` : 'transparent'
                          }}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Bed size={18} style={{ color: apartment.accentColor }} />
                            <span 
                              className="text-xs uppercase tracking-wider font-light transition-colors duration-700"
                              style={{ color: isHovered ? 'black' : 'white' }}
                            >
                              Sypialnie
                            </span>
                          </div>
                          <div 
                            className="text-lg font-light transition-colors duration-700"
                            style={{ color: isHovered ? 'black' : 'white' }}
                          >
                            {apartment.bedrooms}
                          </div>
                        </div>

                        {/* Guests Card */}
                        <div 
                          className="px-4 py-3 md:px-6 md:py-4 backdrop-blur-sm transition-colors duration-700 border"
                          style={{ 
                            backgroundColor: isHovered ? `${apartment.accentColor}20` : `${apartment.accentColor}30`,
                            borderColor: isHovered ? `${apartment.accentColor}40` : 'transparent'
                          }}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Users size={18} style={{ color: apartment.accentColor }} />
                            <span 
                              className="text-xs uppercase tracking-wider font-light transition-colors duration-700"
                              style={{ color: isHovered ? 'black' : 'white' }}
                            >
                              Goście
                            </span>
                          </div>
                          <div 
                            className="text-lg font-light transition-colors duration-700"
                            style={{ color: isHovered ? 'black' : 'white' }}
                          >
                            {apartment.guests}
                          </div>
                        </div>

                        {/* Rating Card */}
                        <div 
                          className="px-4 py-3 md:px-6 md:py-4 backdrop-blur-sm transition-colors duration-700 border"
                          style={{ 
                            backgroundColor: isHovered ? `${apartment.accentColor}20` : `${apartment.accentColor}30`,
                            borderColor: isHovered ? `${apartment.accentColor}40` : 'transparent'
                          }}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Star size={18} fill={apartment.accentColor} style={{ color: apartment.accentColor }} />
                            <span 
                              className="text-xs uppercase tracking-wider font-light transition-colors duration-700"
                              style={{ color: isHovered ? 'black' : 'white' }}
                            >
                              Ocena
                            </span>
                          </div>
                          <div 
                            className="text-lg font-light transition-colors duration-700"
                            style={{ color: isHovered ? 'black' : 'white' }}
                          >
                            {apartment.rating}/5
                          </div>
                        </div>
                      </div>

                      {/* Price & CTA */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <div className="text-3xl md:text-4xl lg:text-5xl font-light mb-1">
                            <span style={{ color: apartment.accentColor }}>{apartment.price}</span>
                            <span 
                              className="text-2xl md:text-3xl transition-colors duration-700"
                              style={{ color: isHovered ? 'black' : 'white' }}
                            >
                              {' '}zł
                            </span>
                          </div>
                          <div 
                            className="text-xs uppercase tracking-wider font-light transition-colors duration-700"
                            style={{ color: isHovered ? 'black' : 'rgba(255,255,255,0.8)' }}
                          >
                            za noc
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApartmentClick(apartment.id);
                          }}
                          className="flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 hover:opacity-90 transition-all duration-500"
                          style={{ backgroundColor: apartment.accentColor }}
                        >
                          <span className="text-xs md:text-sm uppercase tracking-wider font-light text-white">Zobacz</span>
                          <ArrowRight size={16} className="text-white" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Hover Accent Border */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ boxShadow: `inset 0 0 0 2px ${apartment.accentColor}50` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-40">
          <p className="text-sm text-black/40 mb-8 uppercase tracking-[0.25em] font-light">
            Potrzebujesz pomocy w wyborze?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-black/20 px-10 py-4 hover:border-black hover:bg-black hover:text-white transition-all duration-500 group"
          >
            <span className="text-xs uppercase tracking-[0.25em] font-light">Skontaktuj się</span>
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
};
