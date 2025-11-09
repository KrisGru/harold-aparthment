import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { attractions } from '@/data/attractions';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const AttractionImageSlider = () => {
  const navigate = useNavigate();
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleAttractionClick = (id: string) => {
    navigate(`/attraction/${id}`);
  };

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth / 2; // Scroll half the visible width
      sliderRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative bg-white p-4 md:p-6 rounded-lg shadow-lg mb-8"> {/* Zmieniono rounded-t-lg na rounded-lg, usunięto border-b, dodano mb-8 */}
      <h3 className="text-xl md:text-2xl font-light uppercase tracking-wider text-gray-900 mb-4">
        Odkryj nasze atrakcje
      </h3>

      <div className="relative">
        <button
          onClick={() => scrollSlider('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md z-10 hover:bg-white transition-colors hidden md:flex items-center justify-center"
          aria-label="Przewiń w lewo"
        >
          <ArrowLeft size={20} />
        </button>

        <div
          ref={sliderRef}
          className="flex overflow-x-scroll snap-x snap-mandatory space-x-4 pb-2 custom-scrollbar"
        >
          {attractions.map((attraction) => (
            <button
              key={attraction.id}
              onClick={() => handleAttractionClick(attraction.id)}
              className="flex-shrink-0 w-64 snap-center bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 text-left"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={attraction.heroImage}
                  alt={attraction.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30"></div>
              </div>
              <div className="p-3">
                <h4 className="text-base font-semibold text-gray-900 mb-1">
                  {attraction.name}
                </h4>
                <p className="text-xs text-gray-600">
                  {attraction.location}
                </p>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollSlider('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md z-10 hover:bg-white transition-colors hidden md:flex items-center justify-center"
          aria-label="Przewiń w prawo"
        >
          <ArrowRight size={20} />
        </button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};
