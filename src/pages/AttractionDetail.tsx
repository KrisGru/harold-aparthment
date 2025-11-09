import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, ChevronLeft, ChevronRight } from "lucide-react";

const attractionsData = {
  "krakow": {
    id: "krakow",
    title: "Atrakcje Krakowa",
    location: "Kraków, Małopolska",
    description: "Kraków to jedno z najpiękniejszych miast w Polsce, pełne historii, kultury i niepowtarzalnego klimatu.",
    fullDescription: "Kraków, dawna stolica Polski, to miasto o ponad tysiącletniej historii. Jego Stare Miasto zostało wpisane na pierwszą listę światowego dziedzictwa UNESCO. To miejsce, gdzie historia spotyka się z nowoczesnością, a zabytki sąsiadują z tętniącymi życiem kawiarniami i restauracjami.",
    places: [
      {
        name: "Rynek Główny",
        description: "Jeden z największych średniowiecznych placów w Europie. Serce Krakowa, pełne zabytków, restauracji i kawiarni.",
        details: "Rynek Główny w Krakowie to jeden z największych średniowiecznych placów miejskich w Europie. Jego historia sięga XIII wieku, kiedy to został wytyczony podczas lokacji miasta na prawie magdeburskim.\n\nNa placu znajdują się najważniejsze zabytki Krakowa, w tym Sukiennice, Kościół Mariacki oraz Wieża Ratuszowa. To miejsce tętni życiem przez cały rok - odbywają się tu koncerty, festiwale i jarmarki.\n\nW okolicy znajduje się mnóstwo restauracji, kawiarni i sklepów. To idealne miejsce na rozpoczęcie zwiedzania Krakowa.",
        distance: "5 min spacerem od apartamentu",
        time: "2-3 godziny",
        images: [
          "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=1200&q=80",
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80",
          "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&q=80",
        ]
      },
      {
        name: "Zamek Królewski na Wawelu",
        description: "Historyczna rezydencja królów Polski, symbol narodowy. Kompleks architektoniczny z XIV wieku.",
        details: "Zamek Królewski na Wawelu to jeden z najważniejszych zabytków Polski i symbol polskiej państwowości. Przez wieki był siedzibą królów Polski i centrum życia politycznego kraju.\n\nKompleks składa się z zamku królewskiego, katedry wawelskiej oraz licznych budynków pomocniczych. Wewnątrz można podziwiać bogate zbiory sztuki, w tym arrasy flamandzkie i koronę królewską.\n\nZ wzgórza wawelskiego roztacza się piękny widok na Wisłę i Kraków. To miejsce obowiązkowe dla każdego turysty odwiedzającego miasto.",
        distance: "10 min spacerem od apartamentu",
        time: "3-4 godziny",
        images: [
          "https://images.unsplash.com/photo-1589395937658-0e18f8c6e8c7?w=1200&q=80",
          "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1200&q=80",
          "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=1200&q=80",
        ]
      },
      {
        name: "Kazimierz",
        description: "Dawna dzielnica żydowska, dziś tętniąca życiem artystycznym i gastronomicznym.",
        details: "Kazimierz to historyczna dzielnica Krakowa, która przez wieki była centrum życia żydowskiego w Polsce. Dziś to jedna z najbardziej klimatycznych części miasta, pełna artystycznych kawiarni, galerii sztuki i restauracji.\n\nW dzielnicy zachowało się wiele synagog i cmentarzy żydowskich, które przypominają o bogatej historii tego miejsca. Kazimierz był również miejscem akcji filmu 'Lista Schindlera'.\n\nWieczorami dzielnica tętni życiem - liczne kluby i bary przyciągają zarówno mieszkańców, jak i turystów. To idealne miejsce na wieczorny spacer i kolację.",
        distance: "15 min spacerem od apartamentu",
        time: "pół dnia",
        images: [
          "https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&q=80",
          "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80",
          "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=1200&q=80",
        ]
      },
      {
        name: "Muzeum Narodowe",
        description: "Jedno z największych muzeów w Polsce, z bogatymi zbiorami sztuki polskiej i europejskiej.",
        details: "Muzeum Narodowe w Krakowie to jedna z najważniejszych instytucji kulturalnych w Polsce. Posiada bogate zbiory sztuki polskiej i europejskiej, od średniowiecza po współczesność.\n\nW kolekcji znajdują się dzieła najwybitniejszych polskich artystów, w tym Jana Matejki, Stanisława Wyspiańskiego i Jacka Malczewskiego. Muzeum organizuje również liczne wystawy czasowe.\n\nTo miejsce obowiązkowe dla miłośników sztuki i kultury.",
        distance: "20 min spacerem od apartamentu",
        time: "2-3 godziny",
        images: [
          "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?w=1200&q=80",
          "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1200&q=80",
        ]
      },
    ],
  },
  "wieliczka": {
    id: "wieliczka",
    title: "Atrakcje Wieliczki",
    location: "Wieliczka, Małopolska",
    description: "Wieliczka to urokliwe miasteczko znane przede wszystkim z historycznej Kopalni Soli.",
    fullDescription: "Wieliczka to małe miasteczko w Małopolsce, które zyskało światową sławę dzięki swojej kopalni soli. To miejsce, gdzie historia górnictwa spotyka się z pięknem architektury solnej i spokojem małomiasteczkowego życia.",
    places: [
      {
        name: "Kopalnia Soli Wieliczka",
        description: "Unikalny zabytek wpisany na listę UNESCO. Podziemne trasy turystyczne prowadzą przez komory i kaplice wykute w soli.",
        details: "Kopalnia Soli w Wieliczce to jeden z najstarszych zakładów górniczych na świecie, działający nieprzerwanie od XIII wieku. W 1978 roku została wpisana na pierwszą listę światowego dziedzictwa UNESCO.\n\nPodziemna trasa turystyczna prowadzi przez liczne komory, korytarze i kaplice wykute w soli. Najsłynniejsza jest Kaplica św. Kingi - podziemny kościół całkowicie wykonany z soli, wraz z ołtarzami i rzeźbami.\n\nKopalnia znajduje się na głębokości do 327 metrów pod ziemią. Temperatura w kopalni wynosi około 14-16°C przez cały rok. To niezapomniane doświadczenie dla każdego odwiedzającego.",
        distance: "10 min spacerem od apartamentu",
        time: "3-4 godziny",
        images: [
          "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&q=80",
          "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=1200&q=80",
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        ]
      },
      {
        name: "Zamek Żupny",
        description: "Historyczna siedziba zarządu kopalni soli, dziś muzeum żup krakowskich.",
        details: "Zamek Żupny w Wieliczce to gotycki kompleks budynków z XIII wieku, który przez wieki służył jako siedziba zarządu kopalni soli. Dziś mieści się tu Muzeum Żup Krakowskich.\n\nW muzeum można poznać historię wydobycia soli w regionie, zobaczyć historyczne narzędzia górnicze oraz dowiedzieć się o życiu górników na przestrzeni wieków.\n\nZamek jest doskonałym uzupełnieniem wizyty w Kopalni Soli i pozwala lepiej zrozumieć znaczenie tego miejsca dla historii regionu.",
        distance: "12 min spacerem od apartamentu",
        time: "1-2 godziny",
        images: [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
          "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200&q=80",
        ]
      },
      {
        name: "Park św. Kingi",
        description: "Zielona oaza spokoju w centrum miasta, idealna na spacery i relaks.",
        details: "Park św. Kingi to piękny park miejski w centrum Wieliczki, nazwany na cześć patronki górników. To idealne miejsce na odpoczynek po zwiedzaniu Kopalni Soli.\n\nW parku znajdują się malownicze alejki, stawy oraz liczne ławeczki. Latem można tu spotkać rodziny z dziećmi, a jesienią park zachwyca kolorami liści.\n\nTo doskonałe miejsce na piknik lub spokojny spacer w otoczeniu przyrody.",
        distance: "8 min spacerem od apartamentu",
        time: "1 godzina",
        images: [
          "https://images.unsplash.com/photo-1590073844006-33379778ae09?w=1200&q=80",
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
        ]
      },
    ],
  },
};

export const AttractionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedPlaceIndex, setSelectedPlaceIndex] = useState(0); // Index of the currently selected place
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // Index of the current image in the place's gallery
  const scrollRef = useRef<HTMLDivElement>(null);

  const attractionCity = attractionsData[id as keyof typeof attractionsData];

  useEffect(() => {
    // Scroll to specific attraction if hash is present
    const hash = window.location.hash.substring(1); // Remove '#'
    if (hash && attractionCity) {
      const decodedHash = decodeURIComponent(hash.replace(/-/g, ' '));
      const placeIndex = attractionCity.places.findIndex(place => place.name === decodedHash);
      if (placeIndex !== -1) {
        setSelectedPlaceIndex(placeIndex);
        setCurrentImageIndex(0); // Reset image index for new place
        setTimeout(() => {
          const element = document.getElementById(`place-${placeIndex}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }
  }, [id, attractionCity]);


  if (!attractionCity) {
    return <div>Attraction not found</div>;
  }

  const allAttractionCities = Object.values(attractionsData).map(loc => ({
    id: loc.id,
    name: loc.title,
  }));

  const handleAttractionCityClick = (cityId: string) => {
    navigate(`/attractions/${cityId}`);
  };

  const handlePlaceClick = (idx: number) => {
    setSelectedPlaceIndex(idx);
    setCurrentImageIndex(0); // Reset image index for new place
    setTimeout(() => {
      const element = document.getElementById(`place-${idx}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const currentPlace = attractionCity.places[selectedPlaceIndex];

  const nextImage = () => {
    if (currentPlace && currentPlace.images) {
      setCurrentImageIndex((prev) => (prev + 1) % currentPlace.images.length);
    }
  };

  const prevImage = () => {
    if (currentPlace && currentPlace.images) {
      setCurrentImageIndex((prev) => (prev - 1 + currentPlace.images.length) % currentPlace.images.length);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm uppercase tracking-wider">Back to Home</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="text-2xl">🐸</div>
            <div className="text-sm uppercase tracking-[0.3em]">Harold Apartments</div>
          </div>
        </div>
        {/* Attraction City Navigation */}
        <div className="overflow-x-auto whitespace-nowrap py-2 px-6 border-t border-black/10 lg:hidden">
          <div className="inline-flex gap-4">
            {allAttractionCities.map((city) => (
              <button
                key={city.id}
                onClick={() => handleAttractionCityClick(city.id)}
                className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors ${
                  id === city.id ? "bg-black text-white" : "text-black/60 hover:text-black hover:bg-black/5"
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
        <div className="hidden lg:flex justify-center py-2 px-6 border-t border-black/10">
          <div className="flex gap-4">
            {allAttractionCities.map((city) => (
              <button
                key={city.id}
                onClick={() => handleAttractionCityClick(city.id)}
                className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors ${
                  id === city.id ? "bg-black text-white" : "text-black/60 hover:text-black hover:bg-black/5"
                }`}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-24 max-w-7xl mx-auto px-6 py-12">
        {/* Main City Info */}
        <div className="max-w-5xl mx-auto mb-16">
          <h1 className="text-4xl font-light uppercase tracking-[0.15em] mb-4">{attractionCity.title}</h1>
          <div className="flex items-center gap-2 text-black/60 mb-6">
            <MapPin size={16} />
            <span className="text-sm uppercase tracking-wider">{attractionCity.location}</span>
          </div>
          <div className="h-px w-full bg-black/10 mb-6"></div>
          <p className="text-black/70 leading-relaxed mb-4 text-lg">{attractionCity.description}</p>
          <p className="text-black/70 leading-relaxed">{attractionCity.fullDescription}</p>
        </div>

        {/* Places List with Galleries */}
        <div className="mb-12" ref={scrollRef}>
          <h2 className="text-2xl font-light uppercase tracking-[0.15em] mb-8">Miejsca do odwiedzenia</h2>
          <div className="space-y-6">
            {attractionCity.places.map((place, idx) => (
              <div key={idx} id={`place-${idx}`} className="bg-white border border-black/10 overflow-hidden">
                <button
                  onClick={() => handlePlaceClick(idx)}
                  className="w-full p-6 text-left hover:bg-black/5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-grow">
                      <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-2">
                        {place.name}
                      </h3>
                      <p className="text-sm text-black/60 mb-3">{place.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-black/50 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <MapPin size={14} />
                          <span>{place.distance}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          <span>{place.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`transform transition-transform duration-300 ${selectedPlaceIndex === idx ? 'rotate-180' : ''}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>
                </button>
                {selectedPlaceIndex === idx && currentPlace && currentPlace.images && (
                  <div className="px-6 pb-6 animate-fadeIn">
                    <div className="h-px w-full bg-black/10 mb-6"></div>
                    <p className="text-black/70 leading-relaxed whitespace-pre-line mb-6">
                      {currentPlace.details}
                    </p>
                    {/* Individual Place Gallery */}
                    {currentPlace.images.length > 0 && (
                      <div className="mb-6">
                        <div className="relative mb-4">
                          <img
                            src={currentPlace.images[currentImageIndex]}
                            alt={currentPlace.name}
                            className="w-full h-[400px] object-cover brightness-75"
                            loading="lazy"
                          />
                          {currentPlace.images.length > 1 && (
                            <>
                              <button
                                onClick={prevImage}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 hover:bg-white transition-colors"
                              >
                                <ChevronLeft size={20} />
                              </button>
                              <button
                                onClick={nextImage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 p-2 hover:bg-white transition-colors"
                              >
                                <ChevronRight size={20} />
                              </button>
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                                {currentPlace.images.map((_, imgIdx) => (
                                  <button
                                    key={imgIdx}
                                    onClick={() => setCurrentImageIndex(imgIdx)}
                                    className={`h-1.5 transition-all duration-300 ${
                                      imgIdx === currentImageIndex ? "w-6 bg-black" : "w-1.5 bg-black/20"
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {currentPlace.images.map((img, imgIdx) => (
                            <button
                              key={imgIdx}
                              onClick={() => setCurrentImageIndex(imgIdx)}
                              className={`h-16 overflow-hidden ${
                                currentImageIndex === imgIdx ? "ring-1 ring-black" : "opacity-60 hover:opacity-100"
                              } transition-all`}
                            >
                              <img src={img} alt={`View ${imgIdx + 1}`} className="w-full h-full object-cover brightness-75" loading="lazy" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-light uppercase tracking-[0.15em] mb-6">Lokalizacja</h2>
          <div className="w-full h-[400px] bg-stone-100">
            <iframe
              src={
                id === "krakow"
                  ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40774.38267953!2d19.9167!3d50.0647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471644c0354e18d1%3A0xb46bb6b576478abf!2sKrak%C3%B3w%2C%20Poland!5e0!3m2!1sen!2sus!4v1234567890"
                  : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20387.19133976!2d20.0647!3d49.9833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165b6d0d2e5b5d%3A0x5c5e5e5e5e5e5e5e!2sWieliczka%2C%20Poland!5e0!3m2!1sen!2sus!4v1234567890"
              }
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-black text-white p-12 text-center">
          <h3 className="text-2xl font-light uppercase tracking-[0.2em] mb-4">
            Zarezerwuj swój pobyt
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Odkryj wszystkie te miejsca mieszkając w naszych luksusowych apartamentach
          </p>
          <button
            onClick={() => navigate("/#apartments")}
            className="bg-white text-black px-8 py-4 text-sm uppercase tracking-wider hover:bg-white/90 transition-colors"
          >
            Zobacz Apartamenty
          </button>
        </div>
      </div>
    </div>
  );
};
