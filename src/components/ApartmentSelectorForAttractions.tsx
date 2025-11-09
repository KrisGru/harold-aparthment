import React from 'react';
import { apartments } from '@/data/apartments';
import { useLanguage } from '@/contexts/LanguageContext';

interface ApartmentSelectorForAttractionsProps {
  selectedApartmentId: string | null;
  onSelectApartment: (id: string) => void;
}

export const ApartmentSelectorForAttractions: React.FC<ApartmentSelectorForAttractionsProps> = ({
  selectedApartmentId,
  onSelectApartment,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-4 md:p-6 border-b border-gray-200 rounded-t-lg">
      <h3 className="text-xl md:text-2xl font-light uppercase tracking-wider text-gray-900 mb-2">Planuj swoją wycieczkę</h3>
      <p className="text-sm text-gray-600 mb-4">Wybierz apartament, aby zobaczyć najbliższe atrakcje:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {apartments.map((apartment) => (
          <button
            key={apartment.id}
            onClick={() => onSelectApartment(apartment.id)}
            className={`
              p-3 md:p-4 border transition-all duration-200 text-left flex items-center gap-3
              ${selectedApartmentId === apartment.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
          >
            <div
              className="w-4 h-4 md:w-5 md:h-5 rounded-full flex-shrink-0"
              style={{ backgroundColor: apartment.color }}
            ></div>
            <div className="flex-1">
              <h4 className={`font-medium text-sm md:text-base ${selectedApartmentId === apartment.id ? 'text-blue-900' : 'text-gray-900'}`}>
                {apartment.name}
              </h4>
              <p className={`text-xs md:text-sm ${selectedApartmentId === apartment.id ? 'text-blue-700' : 'text-gray-600'}`}>
                {apartment.location.split(',')[0]}
              </p>
            </div>
            {selectedApartmentId === apartment.id && (
              <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
