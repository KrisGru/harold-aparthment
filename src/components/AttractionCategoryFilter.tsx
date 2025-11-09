import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Mountain, Landmark, Baby, Coffee } from 'lucide-react'; // Import icons for categories

interface AttractionCategoryFilterProps {
  selectedCategories: Set<string>;
  onToggleCategory: (category: string) => void;
}

export const AttractionCategoryFilter: React.FC<AttractionCategoryFilterProps> = ({
  selectedCategories,
  onToggleCategory,
}) => {
  const { t } = useLanguage();

  const categories = [
    { id: "NATURA", name: "Natura", icon: Mountain, color: "#4CAF50" },
    { id: "ZWIEDZANIE", name: "Zwiedzanie", icon: Landmark, color: "#2196F3" },
    { id: "DZIECI", name: "Dla Dzieci", icon: Baby, color: "#FFC107" },
    { id: "RELAKS", name: "Relaks", icon: Coffee, color: "#9C27B0" },
  ];

  return (
    <div className="bg-white p-4 md:p-6 border-b border-gray-200 rounded-t-lg">
      <h3 className="text-xl md:text-2xl font-light uppercase tracking-wider text-gray-900 mb-2">
        Filtruj atrakcje
      </h3>
      <p className="text-sm text-gray-600 mb-4">Wybierz kategorie, które Cię interesują:</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {categories.map((category) => {
          const isActive = selectedCategories.has(category.id);
          const IconComponent = category.icon;

          return (
            <button
              key={category.id}
              onClick={() => onToggleCategory(category.id)}
              className={`
                p-3 md:p-4 border transition-all duration-200 text-left flex items-center gap-3
                ${isActive
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }
              `}
            >
              <div
                className="w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: isActive ? category.color : '#E0E0E0' }}
              >
                <IconComponent size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className={`font-medium text-sm md:text-base ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>
                  {category.name}
                </h4>
              </div>
              {isActive && (
                <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
