import React from "react";

export const LocationMapSection = () => {
  return (
    <section className="text-stone-900 bg-white box-border caret-transparent py-[60px] md:py-[90px]">
      <div className="items-stretch box-border caret-transparent flex flex-col h-full justify-center max-w-[1350px] min-w-0 w-full mx-auto px-[30px] md:min-w-[1350px]">
        <div className="box-border caret-transparent flex flex-col text-center mb-16">
          <h3 className="text-3xl md:text-5xl font-light uppercase tracking-[0.3em] mb-6">
            Nasze Lokalizacje
          </h3>
          <div className="h-px w-24 bg-black/20 mx-auto mb-6"></div>
          <p className="text-sm text-black/60 max-w-[600px] mx-auto uppercase tracking-wider">
            Odkryj, gdzie znajdują się nasze apartamenty i zaplanuj swoją podróż.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-2xl font-light uppercase tracking-[0.2em] mb-6 text-center">Kraków</h4>
            <div className="w-full h-[400px] bg-stone-100 mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40774.38267953!2d19.9167!3d50.0647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471644c0354e18d1%3A0xb46bb6b576478abf!2sKrak%C3%B3w%2C%20Poland!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <p className="text-sm text-black/60 text-center font-light">Dwa apartamenty w centrum Krakowa</p>
          </div>
          <div>
            <h4 className="text-2xl font-light uppercase tracking-[0.2em] mb-6 text-center">Wieliczka</h4>
            <div className="w-full h-[400px] bg-stone-100 mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20387.19133976!2d20.0647!3d49.9833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165b6d0d2e5b5d%3A0x5c5e5e5e5e5e5e5e!2sWieliczka%2C%20Poland!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <p className="text-sm text-black/60 text-center font-light">Jeden apartament w Wieliczce</p>
          </div>
        </div>
      </div>
    </section>
  );
};
