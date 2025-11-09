import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Calendar } from "react-calendar";
import { ArrowLeft, MapPin, Users, Bed, Wifi, Car, Coffee, ChevronLeft, ChevronRight, Star, Check, X } from "lucide-react";
import "react-calendar/dist/Calendar.css";
import { useLanguage } from "@/contexts/LanguageContext";

const apartments = {
  "krakow1": {
    id: "krakow1",
    titleKey: "apartments.krakow1.title",
    location: "Kraków, Centrum",
    bedrooms: 2,
    guests: 4,
    price: 300,
    rating: 4.9,
    reviewCount: 127,
    heroImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80",
    heroQuote: "Najpiękniejszy apartament w jakim byliśmy! Widoki zapierają dech w piersiach.",
    heroAuthor: "Anna K.",
    accentColor: "#C9A961",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    ],
    descriptionKey: "apartments.krakow1.description",
    fullDescription: "Ten elegancki apartament znajduje się w prestiżowej lokalizacji w centrum Krakowa, zaledwie kilka minut spacerem od Rynku Głównego. Oferuje nowoczesne wnętrza z wysokiej jakości wykończeniem, w pełni wyposażoną kuchnię oraz przestronny salon z wyjściem na balkon. Dwie sypialnie zapewniają komfortowy wypoczynek dla maksymalnie 4 osób.",
    amenities: [
      { icon: Wifi, labelKey: "apartment.wifi" },
      { icon: Car, labelKey: "apartment.parking" },
      { icon: Coffee, labelKey: "apartment.kitchen" },
      { icon: Bed, labelKey: "apartment.bedding" },
    ],
    attractions: [
      { name: "Rynek Główny", distance: "5 min spacerem", icon: "🏛️", cityId: "krakow", attractionName: "Rynek Główny" },
      { name: "Wawel", distance: "10 min spacerem", icon: "🏰", cityId: "krakow", attractionName: "Zamek Królewski na Wawelu" },
      { name: "Kazimierz", distance: "15 min spacerem", icon: "🎨", cityId: "krakow", attractionName: "Kazimierz" },
      { name: "Muzeum Narodowe", distance: "8 min spacerem", icon: "🖼️", cityId: "krakow", attractionName: "Muzeum Narodowe" },
    ],
    bookedDates: [
      new Date(2025, 0, 15),
      new Date(2025, 0, 16),
      new Date(2025, 0, 20),
      new Date(2025, 0, 21),
      new Date(2025, 0, 22),
    ],
  },
  "krakow2": {
    id: "krakow2",
    titleKey: "apartments.krakow2.title",
    location: "Kraków, Kazimierz",
    bedrooms: 1,
    guests: 2,
    price: 250,
    rating: 4.8,
    reviewCount: 89,
    heroImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80",
    heroQuote: "Cudownie spędzony czas. Apartament był przestronny i czysty, lokalizacja idealna!",
    heroAuthor: "Marek P.",
    accentColor: "#8B6F47",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
    ],
    descriptionKey: "apartments.krakow2.description",
    fullDescription: "Urokliwy apartament w samym sercu Kazimierza, historycznej dzielnicy żydowskiej Krakowa. Idealny dla par szukających autentycznego doświadczenia. Apartament znajduje się w odnowionej kamienicy z XIX wieku, oferując nowoczesny komfort w historycznym otoczeniu.",
    amenities: [
      { icon: Wifi, labelKey: "apartment.wifi" },
      { icon: Coffee, labelKey: "apartment.kitchen" },
    ],
    attractions: [
      { name: "Plac Nowy", distance: "2 min spacerem", icon: "🍽️", cityId: "krakow", attractionName: "Kazimierz" },
      { name: "Synagoga Remuh", distance: "5 min spacerem", icon: "🕍", cityId: "krakow", attractionName: "Kazimierz" },
      { name: "Muzeum Fabryka Schindlera", distance: "10 min spacerem", icon: "🏭", cityId: "krakow", attractionName: "Muzeum Narodowe" },
      { name: "Rynek Główny", distance: "15 min spacerem", icon: "🏛️", cityId: "krakow", attractionName: "Rynek Główny" },
    ],
    bookedDates: [
      new Date(2025, 0, 18),
      new Date(2025, 0, 19),
      new Date(2025, 0, 25),
      new Date(2025, 0, 26),
    ],
  },
  "wieliczka": {
    id: "wieliczka",
    titleKey: "apartments.wieliczka.title",
    location: "Wieliczka",
    bedrooms: 3,
    guests: 6,
    price: 400,
    rating: 5.0,
    reviewCount: 64,
    heroImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&q=80",
    heroQuote: "Klimat miejsca zwala z nóg! Wszystko dopracowane w najmniejszym szczególe.",
    heroAuthor: "Joanna W.",
    accentColor: "#7A9B9E",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    ],
    descriptionKey: "apartments.wieliczka.description",
    fullDescription: "Przestronny apartament rodzinny w spokojnej okolicy Wieliczki, zaledwie 10 minut spacerem od słynnej Kopalni Soli. Oferuje trzy sypialnie, duży salon z jadalnią oraz prywatny ogród z placem zabaw dla dzieci. Idealne miejsce dla rodzin pragnących połączyć zwiedzanie z relaksem.",
    amenities: [
      { icon: Wifi, labelKey: "apartment.wifi" },
      { icon: Car, labelKey: "apartment.parking" },
      { icon: Coffee, labelKey: "apartment.kitchen" },
      { icon: Bed, labelKey: "apartment.bedding" },
    ],
    attractions: [
      { name: "Kopalnia Soli Wieliczka", distance: "10 min spacerem", icon: "⛏️", cityId: "wieliczka", attractionName: "Kopalnia Soli Wieliczka" },
      { name: "Zamek Żupny", distance: "12 min spacerem", icon: "🏰", cityId: "wieliczka", attractionName: "Zamek Żupny" },
      { name: "Park św. Kingi", distance: "8 min spacerem", icon: "🌳", cityId: "wieliczka", attractionName: "Park św. Kingi" },
      { name: "Rynek Wieliczka", distance: "5 min spacerem", icon: "🏛️", cityId: "wieliczka", attractionName: "Zamek Żupny" },
    ],
    bookedDates: [
      new Date(2025, 0, 22),
      new Date(2025, 0, 23),
      new Date(2025, 0, 24),
      new Date(2025, 0, 28),
      new Date(2025, 0, 29),
    ],
  },
};

export const ApartmentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [calendarMode, setCalendarMode] = useState<"view" | "book">("view");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [heroColorized, setHeroColorized] = useState(false);

  const apartment = apartments[id as keyof typeof apartments];

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
    
    // Animate hero image from grayscale to color after 1 second
    const timer = setTimeout(() => {
      setHeroColorized(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  if (!apartment) {
    return <div>{t("apartment.notFound")}</div>;
  }

  const handleBackClick = () => {
    sessionStorage.setItem('scrollToApartment', apartment.id);
    navigate("/");
  };

  const tileDisabled = ({ date }: { date: Date }) => {
    if (calendarMode === "view") {
      return false;
    }
    return apartment.bookedDates.some(
      (bookedDate) =>
        bookedDate.getDate() === date.getDate() &&
        bookedDate.getMonth() === date.getMonth() &&
        bookedDate.getFullYear() === date.getFullYear()
    );
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const isBooked = apartment.bookedDates.some(
      (bookedDate) =>
        bookedDate.getDate() === date.getDate() &&
        bookedDate.getMonth() === date.getMonth() &&
        bookedDate.getFullYear() === date.getFullYear()
    );
    
    if (calendarMode === "view" && isBooked) {
      return "booked-date";
    }
    
    return "";
  };

  const handleDateChange = (value: any) => {
    if (calendarMode === "book") {
      if (Array.isArray(value)) {
        setSelectedDates(value);
      } else {
        setSelectedDates([value]);
      }
    }
  };

  const handleBooking = () => {
    if (selectedDates.length === 0) {
      alert("Proszę wybrać daty pobytu");
      return;
    }
    setShowBookingModal(true);
  };

  const handleAttractionClick = (cityId: string, attractionName: string) => {
    const encodedAttractionName = encodeURIComponent(attractionName.replace(/\s/g, '-'));
    navigate(`/attractions/${cityId}#${encodedAttractionName}`);
  };

  const calculateNights = () => {
    if (selectedDates.length === 2) {
      const diffTime = Math.abs(selectedDates[1].getTime() - selectedDates[0].getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  };

  const totalPrice = calculateNights() * apartment.price;

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section with Quote */}
      <div className={`relative h-screen transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0">
          <img
            src={apartment.heroImage}
            alt={t(apartment.titleKey)}
            className={`w-full h-full object-cover brightness-50 transition-all duration-1000 ${
              heroColorized ? 'grayscale-0' : 'grayscale'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        </div>
        
        <div className="relative h-full flex flex-col justify-between pt-12 pb-16 px-6 max-w-7xl mx-auto">
          {/* Top Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Back Button */}
            <button
              onClick={handleBackClick}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={20} />
              <span className="text-sm uppercase tracking-wider">{t("apartment.back")}</span>
            </button>

            <div className="flex items-center gap-2 text-white/80 mb-4">
              <MapPin size={18} />
              <span className="text-sm uppercase tracking-wider">{apartment.location}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light uppercase tracking-[0.2em] text-white mb-6">
              {t(apartment.titleKey)}
            </h1>
          </div>

          {/* Bottom Quote */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="max-w-3xl">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="white" className="text-white" />
                  ))}
                </div>
                <blockquote className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-4 italic">
                  "{apartment.heroQuote}"
                </blockquote>
                <cite className="text-sm text-white/80 uppercase tracking-wider not-italic">
                  — {apartment.heroAuthor}
                </cite>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Premium Stats Bar */}
        <div className="relative mb-24">
          {/* Decorative Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px" style={{ backgroundColor: apartment.accentColor }}></div>
          
          <div className="pt-12 pb-16">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                {/* Bedrooms */}
                <div className="relative group">
                  <div className="text-center p-8 transition-all duration-300 hover:bg-stone-50">
                    <div className="inline-flex items-center justify-center w-16 h-16 mb-6 transition-all duration-300" 
                         style={{ backgroundColor: `${apartment.accentColor}15` }}>
                      <Bed size={28} style={{ color: apartment.accentColor }} />
                    </div>
                    <div className="text-5xl font-light mb-3" style={{ color: apartment.accentColor }}>
                      {apartment.bedrooms}
                    </div>
                    <div className="text-xs text-black/40 uppercase tracking-[0.3em] font-light">
                      Sypialnie
                    </div>
                  </div>
                  {/* Vertical Divider */}
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-black/10"></div>
                </div>

                {/* Guests */}
                <div className="relative group">
                  <div className="text-center p-8 transition-all duration-300 hover:bg-stone-50">
                    <div className="inline-flex items-center justify-center w-16 h-16 mb-6 transition-all duration-300" 
                         style={{ backgroundColor: `${apartment.accentColor}15` }}>
                      <Users size={28} style={{ color: apartment.accentColor }} />
                    </div>
                    <div className="text-5xl font-light mb-3" style={{ color: apartment.accentColor }}>
                      {apartment.guests}
                    </div>
                    <div className="text-xs text-black/40 uppercase tracking-[0.3em] font-light">
                      Goście
                    </div>
                  </div>
                  {/* Vertical Divider */}
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-black/10"></div>
                </div>

                {/* Rating */}
                <div className="relative group">
                  <div className="text-center p-8 transition-all duration-300 hover:bg-stone-50">
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={20} 
                          fill={apartment.accentColor} 
                          style={{ color: apartment.accentColor }}
                          className="transition-transform duration-300 hover:scale-110"
                        />
                      ))}
                    </div>
                    <div className="text-5xl font-light mb-3" style={{ color: apartment.accentColor }}>
                      {apartment.rating}
                    </div>
                    <div className="text-xs text-black/40 uppercase tracking-[0.3em] font-light">
                      {apartment.reviewCount} opinii
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Decorative Line */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-black/10 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-16">
            {/* About Section */}
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: apartment.accentColor }}>
                {t("apartment.about")}
              </h2>
              <p className="text-black/70 leading-relaxed text-lg mb-4">{t(apartment.descriptionKey)}</p>
              <p className="text-black/70 leading-relaxed">{apartment.fullDescription}</p>
            </div>

            {/* Amenities */}
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: apartment.accentColor }}>
                {t("apartment.amenities")}
              </h2>
              <div className="grid grid-cols-2 gap-6">
                {apartment.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-stone-50 p-6 hover:bg-stone-100 transition-colors">
                    <div className="bg-black text-white p-3">
                      <amenity.icon size={24} />
                    </div>
                    <span className="text-base">{t(amenity.labelKey)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="animate-fadeIn">
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: apartment.accentColor }}>
                Galeria
              </h2>
              <div className="space-y-6">
                <div className="relative group">
                  <img
                    src={apartment.images[selectedImage]}
                    alt={`${t(apartment.titleKey)} - Zdjęcie ${selectedImage + 1}`}
                    className="w-full h-[500px] object-cover brightness-90 group-hover:brightness-100 transition-all duration-500"
                  />
                  <button
                    onClick={() => setSelectedImage((selectedImage - 1 + apartment.images.length) % apartment.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-4 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => setSelectedImage((selectedImage + 1) % apartment.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-4 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-4">
                  {apartment.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`h-24 overflow-hidden transition-all duration-300 ${
                        selectedImage === idx ? "ring-2 ring-black scale-105" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover brightness-90" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Attractions */}
            {apartment.attractions && apartment.attractions.length > 0 && (
              <div className="animate-fadeIn">
                <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-6 pb-4 border-b-2" style={{ borderColor: apartment.accentColor }}>
                  {t("apartment.attractionsNearby")}
                </h2>
                <div className="grid grid-cols-2 gap-6">
                  {apartment.attractions.map((attraction, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAttractionClick(attraction.cityId, attraction.attractionName || attraction.name)}
                      className="bg-stone-50 p-6 text-left hover:text-white transition-all duration-300 group"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = apartment.accentColor;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                      }}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-3xl">{attraction.icon}</span>
                        <span className="font-light text-lg">{attraction.name}</span>
                      </div>
                      <span className="text-xs uppercase tracking-wider opacity-60 group-hover:opacity-100">
                        {attraction.distance}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-stone-50 border border-black/10 p-8">
                <div className="mb-6">
                  <div className="text-4xl font-light mb-2">{apartment.price} PLN</div>
                  <div className="text-sm text-black/60 uppercase tracking-wider">{t("apartment.perNight")}</div>
                </div>

                {/* Calendar Mode Toggle */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setCalendarMode("view")}
                    className={`flex-1 py-3 text-xs uppercase tracking-wider transition-all ${
                      calendarMode === "view"
                        ? "bg-black text-white"
                        : "bg-white text-black border border-black/10 hover:bg-black/5"
                    }`}
                  >
                    Zobacz zajęte
                  </button>
                  <button
                    onClick={() => setCalendarMode("book")}
                    className={`flex-1 py-3 text-xs uppercase tracking-wider transition-all ${
                      calendarMode === "book"
                        ? "bg-black text-white"
                        : "bg-white text-black border border-black/10 hover:bg-black/5"
                    }`}
                  >
                    Zarezerwuj
                  </button>
                </div>

                {/* Calendar */}
                <div className="mb-6">
                  <Calendar
                    selectRange={calendarMode === "book"}
                    tileDisabled={tileDisabled}
                    tileClassName={tileClassName}
                    className="apartment-calendar"
                    onChange={handleDateChange}
                    value={calendarMode === "book" ? selectedDates : null}
                  />
                </div>

                {/* Booking Summary */}
                {calendarMode === "book" && selectedDates.length === 2 && (
                  <div className="bg-white p-6 mb-6 border border-black/10">
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-black/60">Liczba nocy:</span>
                        <span className="font-medium">{calculateNights()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-black/60">{apartment.price} PLN × {calculateNights()} nocy:</span>
                        <span className="font-medium">{totalPrice} PLN</span>
                      </div>
                      <div className="h-px bg-black/10 my-3"></div>
                      <div className="flex justify-between text-base font-medium">
                        <span>Razem:</span>
                        <span>{totalPrice} PLN</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                {calendarMode === "book" && (
                  <button
                    onClick={handleBooking}
                    className="w-full text-white px-8 py-4 text-sm uppercase tracking-wider hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: apartment.accentColor }}
                    disabled={selectedDates.length !== 2}
                  >
                    {t("apartment.bookNow")}
                  </button>
                )}

                {calendarMode === "view" && (
                  <div className="text-center text-sm text-black/60 uppercase tracking-wider">
                    <p className="mb-2">Czerwone daty są zajęte</p>
                    <p>Przełącz na "Zarezerwuj" aby wybrać termin</p>
                  </div>
                )}
              </div>

              {/* Contact Info */}
              <div className="text-white p-8" style={{ backgroundColor: apartment.accentColor }}>
                <h3 className="text-lg uppercase tracking-wider mb-4">Masz pytania?</h3>
                <p className="text-white/90 text-sm mb-6">Skontaktuj się z nami, chętnie pomożemy!</p>
                <a
                  href="mailto:recepcja@haroldapartments.com"
                  className="block text-center bg-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-white/90 transition-colors"
                  style={{ color: apartment.accentColor }}
                >
                  Napisz do nas
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-white max-w-2xl w-full p-12 relative">
            <button
              onClick={() => setShowBookingModal(false)}
              className="absolute top-6 right-6 text-black/60 hover:text-black transition-colors"
            >
              <X size={28} />
            </button>
            
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <Check size={32} className="text-green-600" />
              </div>
              <h2 className="text-3xl font-light uppercase tracking-[0.15em] mb-4">
                Rezerwacja potwierdzona!
              </h2>
              <p className="text-black/60">
                Dziękujemy za wybór naszego apartamentu. Szczegóły rezerwacji zostały wysłane na Twój email.
              </p>
            </div>

            <div className="bg-stone-50 p-8 mb-8">
              <h3 className="text-lg uppercase tracking-wider mb-6">Podsumowanie rezerwacji</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-black/60">Apartament:</span>
                  <span className="font-medium">{t(apartment.titleKey)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60">Daty:</span>
                  <span className="font-medium">
                    {selectedDates[0]?.toLocaleDateString('pl-PL')} - {selectedDates[1]?.toLocaleDateString('pl-PL')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60">Liczba nocy:</span>
                  <span className="font-medium">{calculateNights()}</span>
                </div>
                <div className="h-px bg-black/10 my-4"></div>
                <div className="flex justify-between text-lg">
                  <span className="font-medium">Całkowity koszt:</span>
                  <span className="font-medium">{totalPrice} PLN</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowBookingModal(false);
                handleBackClick();
              }}
              className="w-full text-white px-8 py-4 text-sm uppercase tracking-wider hover:opacity-90 transition-colors"
              style={{ backgroundColor: apartment.accentColor }}
            >
              Powrót do apartamentów
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
