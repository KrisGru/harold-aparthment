import React from "react";

export type ApartmentDetailCardProps = {
  imageUrl: string;
  title: string;
  description: string;
  onClick: () => void;
};

export const ApartmentDetailCard: React.FC<ApartmentDetailCardProps> = ({ imageUrl, title, description, onClick }) => {
  return (
    <div
      className="relative text-white box-border caret-transparent h-[360px] md:h-[400px] cursor-pointer group"
      onClick={onClick}
    >
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          sizes="800px"
          className="box-border caret-transparent h-full max-w-full object-cover w-full transition-transform duration-300 group-hover:scale-105"
          alt={title}
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300"></div>
      </div>
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h4 className="text-2xl font-goldplay uppercase tracking-wide mb-2">
          {title}
        </h4>
        <p className="text-sm font-lato opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          {description}
        </p>
      </div>
    </div>
  );
};
