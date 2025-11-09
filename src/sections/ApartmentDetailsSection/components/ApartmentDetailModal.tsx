import React, { useState } from "react";

interface ApartmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  apartment: {
    title: string;
    details: {
      name: string;
      info: string;
    }[];
    moreInfoLink: string;
  };
}

export const ApartmentDetailModal: React.FC<ApartmentDetailModalProps> = ({ isOpen, onClose, apartment }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-[1050] flex items-center justify-center p-6">
      <div className="relative bg-white text-stone-900 w-full max-w-3xl h-[90vh] rounded-lg overflow-hidden flex flex-col">
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-900 text-3xl z-10">
          <i className="text-[24px] font-normal box-border caret-transparent block leading-[24px] font-fh_default before:content-['\f00d']"></i>
        </button>
        <div className="p-6 border-b border-stone-200">
          <h3 className="text-3xl font-goldplay uppercase tracking-wide text-center">
            {apartment.title}
          </h3>
        </div>
        <div className="flex-grow flex flex-col md:flex-row overflow-y-auto">
          <div className="md:w-1/3 p-6 border-r border-stone-200 flex flex-col">
            <h4 className="text-xl font-lato font-semibold mb-4">Informacje:</h4>
            {apartment.details.map((detail, index) => (
              <button
                key={index}
                onClick={() => setSelectedOption(detail.name)}
                className={`text-left p-3 mb-2 rounded-md transition-colors duration-200 ${
                  selectedOption === detail.name ? "bg-stone-400 text-white" : "bg-stone-100 hover:bg-stone-200"
                }`}
              >
                {detail.name}
              </button>
            ))}
          </div>
          <div className="md:w-2/3 p-6">
            {selectedOption ? (
              <div className="font-lato">
                <h5 className="text-2xl font-goldplay uppercase tracking-wide mb-4">{selectedOption}</h5>
                <p>{apartment.details.find(d => d.name === selectedOption)?.info}</p>
              </div>
            ) : (
              <p className="text-stone-500 font-lato">Wybierz opcję, aby zobaczyć szczegóły.</p>
            )}
          </div>
        </div>
        <div className="p-6 border-t border-stone-200 flex justify-center">
          <a
            href={apartment.moreInfoLink}
            className="text-white text-[13px] font-light items-center bg-stone-400 box-border caret-transparent flex tracking-[1.1px] leading-[11px] px-[26px] py-[13px] rounded-[30px] font-lato hover:bg-stone-500"
          >
            <span className="text-[11px] items-center box-border caret-transparent flex leading-[11px] md:text-[13px] md:leading-[13px]">
              <span className="text-[11px] box-border caret-transparent block leading-[11px] md:text-[13px] md:leading-[13px]">
                więcej informacji
              </span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};
