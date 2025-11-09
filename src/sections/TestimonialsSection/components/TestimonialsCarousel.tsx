import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Najpiękniejszy hotel w jakim byliśmy! Obsługa na najwyższym poziomie, a widoki zapierają dech w piersiach. Na pewno wrócimy!",
    rating: "5/5",
    source: "Booking.com",
    author: "Anna K.",
  },
  {
    id: 2,
    text: "Cudownie spędzony czas. Apartament był przestronny i czysty, a lokalizacja idealna do zwiedzania Krakowa. Polecam każdemu!",
    rating: "10/10",
    source: "Airbnb",
    author: "Marek P.",
  },
  {
    id: 3,
    text: "Klimat miejsca zwala z nóg! Wszystko dopracowane w najmniejszym szczególe. Czuliśmy się jak w domu, ale z luksusową oprawą.",
    rating: "10/10",
    source: "Booking.com",
    author: "Joanna W.",
  },
  {
    id: 4,
    text: "Apartament przekroczył nasze oczekiwania. Czysto, wygodnie i blisko wszystkich atrakcji. Właściciele bardzo pomocni i mili.",
    rating: "5/5",
    source: "Airbnb",
    author: "Tomasz S.",
  },
];

export const TestimonialsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative bg-stone-100 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-5xl font-light uppercase tracking-[0.3em] mb-6">
            Co mówią nasi goście
          </h3>
          <div className="h-px w-24 bg-black/20 mx-auto"></div>
        </div>

        <div className="relative bg-white p-12 shadow-lg">
          <div className="text-center mb-8">
            <div className="text-6xl font-light mb-4 text-black/80">
              {currentTestimonial.rating.split('/')[0]}
              <span className="text-3xl text-black/40">/{currentTestimonial.rating.split('/')[1]}</span>
            </div>
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-500 text-xl">★</span>
              ))}
            </div>
          </div>

          <blockquote className="text-xl text-center text-black/80 leading-relaxed mb-8 font-light italic">
            "{currentTestimonial.text}"
          </blockquote>

          <div className="text-center">
            <p className="text-sm uppercase tracking-wider text-black/60 mb-1">{currentTestimonial.author}</p>
            <p className="text-xs uppercase tracking-wider text-black/40">{currentTestimonial.source}</p>
          </div>

          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white border border-black/10 p-3 hover:bg-black hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white border border-black/10 p-3 hover:bg-black hover:text-white transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 transition-all duration-300 ${
                index === currentIndex ? "w-8 bg-black" : "w-2 bg-black/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
