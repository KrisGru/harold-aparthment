import React, { useState, useEffect, useMemo } from "react";
import { InteractiveMap } from "@/components/InteractiveMap";
import { AttractionCategoryFilter } from "@/components/AttractionCategoryFilter";
import { AttractionImageSlider } from "@/components/AttractionImageSlider";
import { attractions } from "@/data/attractions";
import { apartments } from "@/data/apartments";
import { useLanguage } from "@/contexts/LanguageContext";

export const AttractionsSection = () => {
  const { t } = useLanguage();
  const [selectedApartmentId, setSelectedApartmentId] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [userToggledAttractions, setUserToggledAttractions] = useState<Set<string>>(new Set()); // Now a state

  // 1. Attractions filtered by categories
  const attractionsFilteredByCategories = useMemo(() => {
    if (selectedCategories.size === 0) {
      return attractions;
    }
    return attractions.filter(att => selectedCategories.has(att.category));
  }, [selectedCategories]);

  // 2. Attractions filtered by selected apartment (from category-filtered set)
  const attractionsFilteredByApartment = useMemo(() => {
    if (selectedApartmentId) {
      const apartment = apartments.find(ap => ap.id === selectedApartmentId);
      if (apartment) {
        return attractionsFilteredByCategories.filter(att => apartment.nearestAttractions.includes(att.id));
      }
    }
    return attractionsFilteredByCategories; // If no apartment, use category-filtered set
  }, [selectedApartmentId, attractionsFilteredByCategories]);

  // 3. Final active attractions for map/list: combination of filtered and user-toggled
  const activeAttractions = useMemo(() => {
    // If user has manually toggled anything, those are the active ones.
    // Otherwise, the active ones are determined by filters.
    if (userToggledAttractions.size > 0) {
      return userToggledAttractions;
    }
    return new Set(attractionsFilteredByApartment.map(att => att.id));
  }, [attractionsFilteredByApartment, userToggledAttractions]);


  const handleToggleCategory = (category: string) => {
    setSelectedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
    setUserToggledAttractions(new Set()); // Clear manual toggles when filters change
  };

  const handleSelectApartment = (id: string) => {
    setSelectedApartmentId(prevId => (prevId === id ? null : id)); // Toggle selection
    setUserToggledAttractions(new Set()); // Clear manual toggles when filters change
  };

  const toggleAttraction = (id: string) => {
    setUserToggledAttractions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const clearAllFiltersAndToggles = () => {
    setSelectedApartmentId(null);
    setSelectedCategories(new Set());
    setUserToggledAttractions(new Set());
  };

  return (
    <section className="relative text-black bg-stone-50 py-[120px] md:py-[160px] overflow-hidden">
      {/* Header */}
      <div className="max-w-[1800px] mx-auto px-[30px] md:px-[80px] mb-20">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-black/30 font-light block mb-8">
            {t("attractions.subtitle")}
          </span>
          
          <h3 className="text-5xl md:text-7xl font-light uppercase tracking-[0.25em] mb-6">
            {t("attractions.title")}
          </h3>
          
          <div className="w-16 h-px bg-black/20 mx-auto mb-8"></div>
          
          <p className="text-base text-black/50 max-w-[600px] mx-auto leading-relaxed font-light">
            {t("attractions.description")}
          </p>
        </div>
      </div>

      {/* Sekcja MAPA */}
      <section id="mapa" className="max-w-[1800px] mx-auto px-[30px] md:px-[80px] mb-16">
        <h3 className="text-3xl md:text-5xl font-light uppercase tracking-[0.25em] mb-8 text-center">
          Mapa Atrakcji
        </h3>
        <div className="rounded-lg shadow-xl overflow-hidden"> {/* Wspólny kontener z cieniem i zaokrągleniami */}
          {/* Attraction Category Filter Component - NAD MAPĄ */}
          <AttractionCategoryFilter
            selectedCategories={selectedCategories}
            onToggleCategory={handleToggleCategory}
          />

          {/* Interactive Map Component */}
          <InteractiveMap
            selectedApartmentId={selectedApartmentId}
            activeAttractions={activeAttractions}
            onSelectApartment={handleSelectApartment}
          />
        </div>
      </section>

      {/* Sekcja ATRAKCJE */}
      <section id="attractions-list" className="max-w-[1800px] mx-auto px-[30px] md:px-[80px]">
        <h3 className="text-3xl md:text-5xl font-light uppercase tracking-[0.25em] mb-8 text-center">
          Wszystkie Atrakcje
        </h3>
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Attraction Image Slider Component */}
          <AttractionImageSlider />

          {/* Attraction Toggle List */}
          <div className="mt-8 pt-8 border-t border-gray-200"> {/* Dodano margines i separator */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {attractionsFilteredByApartment.map((attraction) => { // Używamy attractionsFilteredByApartment
                const isActive = activeAttractions?.has(attraction.id);
                const emoji = attraction.emoji;
                
                return (
                  <button
                    key={attraction.id}
                    onClick={() => toggleAttraction(attraction.id)}
                    className={`
                      p-4 rounded-xl border-2 transition-all duration-200 text-left
                      ${isActive 
                        ? 'border-blue-500 bg-blue-50 shadow-md' 
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{emoji}</span>
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-1 ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>
                          {attraction.name}
                        </h4>
                        <p className={`text-sm ${isActive ? 'text-blue-700' : 'text-gray-600'}`}>
                          {attraction.apartmentDistance}
                        </p>
                      </div>
                      <div className={`
                        w-5 h-5 rounded-full border-2 flex items-center justify-center
                        ${isActive ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}
                      `}>
                        {isActive && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {activeAttractions && activeAttractions.size > 0 && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-blue-900">
                      Wybrano {activeAttractions.size} {activeAttractions.size === 1 ? 'atrakcję' : 'atrakcje'}
                    </p>
                    <p className="text-sm text-blue-700">Zaplanuj swoją idealną wycieczkę po Krakowie</p>
                  </div>
                  <button
                    onClick={clearAllFiltersAndToggles} // Używamy nowej funkcji resetującej wszystko
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-100 transition-colors"
                  >
                    Wyczyść wszystko
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .leaflet-tooltip {
          background-color: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.25rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          padding: 0.5rem 0.75rem;
          color: #1f2937;
          font-family: inherit;
          white-space: nowrap;
        }
        .leaflet-tooltip.leaflet-tooltip-top:before {
          border-top-color: white;
        }
        .leaflet-tooltip.leaflet-tooltip-bottom:before {
          border-bottom-color: white;
        }
        .leaflet-tooltip.leaflet-tooltip-left:before {
          border-left-color: white;
        }
        .leaflet-tooltip.leaflet-tooltip-right:before {
          border-right-color: white;
        }
      `}</style>
    </section>
  );
};
