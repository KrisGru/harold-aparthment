import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "pl" | "en" | "de" | "uk" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("pl");

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations: Record<Language, Record<string, string>> = {
  pl: {
    // Navigation
    "nav.apartments": "Apartamenty",
    "nav.attractions": "Atrakcje",
    "nav.contact": "Kontakt",
    "nav.gallery": "Galeria",
    "nav.book": "rezerwuj",
    "nav.backToHome": "Powrót do strony głównej",

    // Hero Section
    "hero.title": "Luksusowe Apartamenty",
    "hero.subtitle": "w Krakowie i Wieliczce",
    "hero.scroll": "Przewiń",

    // Apartments Overview
    "apartments.title": "Nasze Apartamenty",
    "apartments.description": "Odkryj nasze luksusowe apartamenty w sercu Krakowa i urokliwej Wieliczce. Idealne na krótki wypad lub dłuższy pobyt.",
    "apartments.krakow1.title": "Apartament Kraków Centrum",
    "apartments.krakow1.bedrooms": "2 sypialnie",
    "apartments.krakow1.price": "od 300 zł/noc",
    "apartments.krakow2.title": "Apartament Kraków Kazimierz",
    "apartments.krakow2.bedrooms": "1 sypialnia",
    "apartments.krakow2.price": "od 250 zł/noc",
    "apartments.wieliczka.title": "Apartament Wieliczka Solna",
    "apartments.wieliczka.bedrooms": "3 sypialnie",
    "apartments.wieliczka.price": "od 400 zł/noc",
    "apartments.button": "zobacz szczegóły",

    // CTA Section
    "cta.title": "Zarezerwuj swój wymarzony pobyt",
    "cta.description": "Doświadcz luksusu i komfortu w naszych apartamentach. Idealne miejsce na relaks i odkrywanie uroków Małopolski.",

    // Apartment Detail Page
    "apartment.back": "Wróć",
    "apartment.titlePrefix": "Harold Apartments",
    "apartment.bedrooms": "Sypialnie",
    "apartment.guests": "Gości",
    "apartment.about": "O Apartamencie",
    "apartment.amenities": "Udogodnienia",
    "apartment.wifi": "Szybkie Wi-Fi",
    "apartment.parking": "Prywatny parking",
    "apartment.kitchen": "W pełni wyposażona kuchnia",
    "apartment.bedding": "Pościel premium",
    "apartment.attractionsNearby": "Atrakcje w Pobliżu",
    "apartment.checkAvailability": "Sprawdź Dostępność",
    "apartment.perNight": "za noc",
    "apartment.bookNow": "Zarezerwuj Teraz",
    "apartment.notFound": "Apartament nie znaleziono",

    // Attraction Detail Page
    "attraction.back": "Wróć",
    "attraction.titlePrefix": "Harold Apartments",
    "attraction.nearby": "Atrakcje w pobliżu",
    "attraction.placesToVisit": "Miejsca do odwiedzenia",
    "attraction.location": "Lokalizacja",
    "attraction.bookYourStay": "Zarezerwuj swój pobyt",
    "attraction.bookYourStayDescription": "Odkryj wszystkie te miejsca mieszkając w naszych luksusowych apartamentach",
    "attraction.seeApartments": "Zobacz Apartamenty",
    "attraction.notFound": "Atrakcji nie znaleziono",

    // Location Map
    "location.title": "Nasze Lokalizacje",
    "location.description": "Odkryj, gdzie znajdują się nasze apartamenty i zaplanuj swoją podróż.",
    "location.krakow": "Kraków",
    "location.wieliczka": "Wieliczka",
    "location.krakowInfo": "Dwa apartamenty w centrum Krakowa",
    "location.wieliczkaInfo": "Jeden apartament w Wieliczce",

    // Attractions Section (Homepage)
    "attractions.title": "Odkryj Atrakcje Małopolski",
    "attractions.description": "Z łatwością zaplanuj swoją idealną wycieczkę, wybierając apartament i eksplorując pobliskie miejsca.",
    "attractions.subtitle": "Twoja podróż zaczyna się tutaj",
    "attractions.button": "zobacz atrakcje",

    // Testimonials
    "testimonials.title": "Co mówią nasi goście",

    // Footer
    "footer.contactUs": "Kontakt",
    "footer.quickLinks": "Szybkie linki",
    "footer.booking": "Zarezerwuj",
    "footer.description": "Luksusowe apartamenty na wynajem w Krakowie i Wieliczce. Doświadcz niezapomnianego pobytu w sercu Małopolski.",
    "footer.email.placeholder": "Twój email",
    "footer.message.placeholder": "Wiadomość (opcjonalnie)",
    "footer.submit": "Wyślij zapytanie",
    "footer.privacy": "Polityka Prywatności",
    "footer.terms": "Regulamin",

    // Cookie Consent
    "cookie.message": "Strona używa cookies w celach statystycznych i funkcjonalnych. Korzystając z niej wyrażasz zgodę na ich wykorzystywanie, zgodnie z",
    "cookie.policy": "polityką prywatności",
    "cookie.accept": "OK",

    // Admin Page Translations
    "admin.login.title": "Admin Login",
    "admin.login.password": "Password",
    "admin.login.button": "Login",
    "admin.backToHome": "Back to Home",
    "admin.dashboard.title": "Admin Dashboard",
    "admin.tab.overview": "Overview",
    "admin.tab.bookings": "Bookings",
    "admin.tab.invoices": "Invoices",
    "admin.overview.apartmentTitle": "Apartment Overview",
    "admin.overview.totalBookings": "Total Bookings",
    "admin.overview.totalRevenue": "Total Revenue",
    "admin.overview.apiIntegration": "API Integration (Mock)",
    "admin.overview.apiDescription": "This section would integrate with external booking APIs (e.g., Booking.com, Airbnb). Below are mock buttons to simulate actions.",
    "admin.overview.fetchBookings": "Fetch Latest Bookings",
    "admin.overview.syncPrices": "Sync Prices",
    "admin.bookings.recentTitle": "Recent Bookings",
    "admin.bookings.bookingId": "Booking ID",
    "admin.bookings.apartment": "Apartment",
    "admin.bookings.client": "Client",
    "admin.bookings.dates": "Dates",
    "admin.bookings.amount": "Amount",
    "admin.bookings.status": "Status",
    "admin.invoices.generateTitle": "Generate Invoice",
    "admin.invoices.clientName": "Client Name",
    "admin.invoices.clientAddress": "Client Address",
    "admin.invoices.serviceDescription": "Service Description",
    "admin.invoices.amount": "Amount (PLN)",
    "admin.invoices.issueDate": "Issue Date",
    "admin.invoices.dueDate": "Due Date",
    "admin.invoices.generateButton": "Generate Invoice",
    "admin.invoices.generatedTitle": "Generated Invoice",
    "admin.invoices.invoiceNo": "Invoice No",
    "admin.invoices.downloadPdf": "Download PDF",
  },
  en: {
    // Navigation
    "nav.apartments": "Apartments",
    "nav.attractions": "Attractions",
    "nav.contact": "Contact",
    "nav.gallery": "Gallery",
    "nav.book": "Book Now",
    "nav.backToHome": "Back to Home",

    // Hero Section
    "hero.title": "Luxury Apartments",
    "hero.subtitle": "in Krakow and Wieliczka",
    "hero.scroll": "Scroll",

    // Apartments Overview
    "apartments.title": "Our Apartments",
    "apartments.description": "Discover our luxury apartments in the heart of Krakow and charming Wieliczka. Perfect for a short getaway or longer stay.",
    "apartments.krakow1.title": "Krakow City Center Apartment",
    "apartments.krakow1.bedrooms": "2 bedrooms",
    "apartments.krakow1.price": "from 300 PLN/night",
    "apartments.krakow2.title": "Krakow Kazimierz Apartment",
    "apartments.krakow2.bedrooms": "1 bedroom",
    "apartments.krakow2.price": "from 250 PLN/night",
    "apartments.wieliczka.title": "Wieliczka Salt Apartment",
    "apartments.wieliczka.bedrooms": "3 bedrooms",
    "apartments.wieliczka.price": "from 400 PLN/night",
    "apartments.button": "see details",

    // CTA Section
    "cta.title": "Book Your Dream Stay",
    "cta.description": "Experience luxury and comfort in our apartments. The perfect place to relax and explore the charms of Lesser Poland.",

    // Apartment Detail Page
    "apartment.back": "Back",
    "apartment.titlePrefix": "Harold Apartments",
    "apartment.bedrooms": "Bedrooms",
    "apartment.guests": "Guests",
    "apartment.about": "About the Apartment",
    "apartment.amenities": "Amenities",
    "apartment.wifi": "Fast Wi-Fi",
    "apartment.parking": "Private parking",
    "apartment.kitchen": "Fully equipped kitchen",
    "apartment.bedding": "Premium bedding",
    "apartment.attractionsNearby": "Attractions Nearby",
    "apartment.checkAvailability": "Check Availability",
    "apartment.perNight": "per night",
    "apartment.bookNow": "Book Now",
    "apartment.notFound": "Apartment not found",

    // Attraction Detail Page
    "attraction.back": "Back",
    "attraction.titlePrefix": "Harold Apartments",
    "attraction.nearby": "Attractions Nearby",
    "attraction.placesToVisit": "Places to Visit",
    "attraction.location": "Location",
    "attraction.bookYourStay": "Book Your Stay",
    "attraction.bookYourStayDescription": "Discover all these places by staying in our luxury apartments",
    "attraction.seeApartments": "See Apartments",
    "attraction.notFound": "Attraction not found",

    // Location Map
    "location.title": "Our Locations",
    "location.description": "Discover where our apartments are located and plan your trip.",
    "location.krakow": "Krakow",
    "location.wieliczka": "Wieliczka",
    "location.krakowInfo": "Two apartments in Krakow city center",
    "location.wieliczkaInfo": "One apartment in Wieliczka",

    // Attractions Section (Homepage)
    "attractions.title": "Discover Lesser Poland's Attractions",
    "attractions.description": "Easily plan your ideal trip by choosing an apartment and exploring nearby places.",
    "attractions.subtitle": "Your journey starts here",
    "attractions.button": "see attractions",

    // Testimonials
    "testimonials.title": "What Our Guests Say",

    // Footer
    "footer.contactUs": "Contact Us",
    "footer.quickLinks": "Quick Links",
    "footer.booking": "Book",
    "footer.description": "Luxury apartments for rent in Krakow and Wieliczka. Experience an unforgettable stay in the heart of Lesser Poland.",
    "footer.email.placeholder": "Your email",
    "footer.message.placeholder": "Message (optional)",
    "footer.submit": "Send Inquiry",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms & Conditions",

    // Cookie Consent
    "cookie.message": "This site uses cookies for statistical and functional purposes. By using it, you consent to their use in accordance with our",
    "cookie.policy": "privacy policy",
    "cookie.accept": "OK",

    // Admin Page Translations
    "admin.login.title": "Admin Login",
    "admin.login.password": "Password",
    "admin.login.button": "Login",
    "admin.backToHome": "Back to Home",
    "admin.dashboard.title": "Admin Dashboard",
    "admin.tab.overview": "Overview",
    "admin.tab.bookings": "Bookings",
    "admin.tab.invoices": "Invoices",
    "admin.overview.apartmentTitle": "Apartment Overview",
    "admin.overview.totalBookings": "Total Bookings",
    "admin.overview.totalRevenue": "Total Revenue",
    "admin.overview.apiIntegration": "API Integration (Mock)",
    "admin.overview.apiDescription": "This section would integrate with external booking APIs (e.g., Booking.com, Airbnb). Below are mock buttons to simulate actions.",
    "admin.overview.fetchBookings": "Fetch Latest Bookings",
    "admin.overview.syncPrices": "Sync Prices",
    "admin.bookings.recentTitle": "Recent Bookings",
    "admin.bookings.bookingId": "Booking ID",
    "admin.bookings.apartment": "Apartment",
    "admin.bookings.client": "Client",
    "admin.bookings.dates": "Dates",
    "admin.bookings.amount": "Amount",
    "admin.bookings.status": "Status",
    "admin.invoices.generateTitle": "Generate Invoice",
    "admin.invoices.clientName": "Client Name",
    "admin.invoices.clientAddress": "Client Address",
    "admin.invoices.serviceDescription": "Service Description",
    "admin.invoices.amount": "Amount (PLN)",
    "admin.invoices.issueDate": "Issue Date",
    "admin.invoices.dueDate": "Due Date",
    "admin.invoices.generateButton": "Generate Invoice",
    "admin.invoices.generatedTitle": "Generated Invoice",
    "admin.invoices.invoiceNo": "Invoice No",
    "admin.invoices.downloadPdf": "Download PDF",
  },
  de: {
    // Navigation
    "nav.apartments": "Apartments",
    "nav.attractions": "Attraktionen",
    "nav.contact": "Kontakt",
    "nav.gallery": "Galerie",
    "nav.book": "Jetzt buchen",
    "nav.backToHome": "Zurück zur Startseite",

    // Hero Section
    "hero.title": "Luxus-Apartments",
    "hero.subtitle": "in Krakau und Wieliczka",
    "hero.scroll": "Scrollen",

    // Apartments Overview
    "apartments.title": "Unsere Apartments",
    "apartments.description": "Entdecken Sie unsere Luxus-Apartments im Herzen von Krakau und im charmanten Wieliczka. Perfekt für einen Kurzurlaub oder längeren Aufenthalt.",
    "apartments.krakow1.title": "Krakau Stadtzentrum Apartment",
    "apartments.krakow1.bedrooms": "2 Schlafzimmer",
    "apartments.krakow1.price": "ab 300 PLN/Nacht",
    "apartments.krakow2.title": "Krakau Kazimierz Apartment",
    "apartments.krakow2.bedrooms": "1 Schlafzimmer",
    "apartments.krakow2.price": "ab 250 PLN/Nacht",
    "apartments.wieliczka.title": "Wieliczka Salz Apartment",
    "apartments.wieliczka.bedrooms": "3 Schlafzimmer",
    "apartments.wieliczka.price": "ab 400 PLN/Nacht",
    "apartments.button": "Details ansehen",

    // CTA Section
    "cta.title": "Buchen Sie Ihren Traumaufenthalt",
    "cta.description": "Erleben Sie Luxus und Komfort in unseren Apartments. Der perfekte Ort zum Entspannen und Erkunden der Reize Kleinpolens.",

    // Apartment Detail Page
    "apartment.back": "Zurück",
    "apartment.titlePrefix": "Harold Apartments",
    "apartment.bedrooms": "Schlafzimmer",
    "apartment.guests": "Gäste",
    "apartment.about": "Über das Apartment",
    "apartment.amenities": "Ausstattung",
    "apartment.wifi": "Schnelles WLAN",
    "apartment.parking": "Privatparkplatz",
    "apartment.kitchen": "Voll ausgestattete Küche",
    "apartment.bedding": "Premium-Bettwäsche",
    "apartment.attractionsNearby": "Attraktionen in der Nähe",
    "apartment.checkAvailability": "Verfügbarkeit prüfen",
    "apartment.perNight": "pro Nacht",
    "apartment.bookNow": "Jetzt buchen",
    "apartment.notFound": "Apartment nicht gefunden",

    // Attraction Detail Page
    "attraction.back": "Zurück",
    "attraction.titlePrefix": "Harold Apartments",
    "attraction.nearby": "Attraktionen in der Nähe",
    "attraction.placesToVisit": "Sehenswürdigkeiten",
    "attraction.location": "Standort",
    "attraction.bookYourStay": "Buchen Sie Ihren Aufenthalt",
    "attraction.bookYourStayDescription": "Entdecken Sie all diese Orte, indem Sie in unseren Luxus-Apartments übernachten",
    "attraction.seeApartments": "Apartments ansehen",
    "attraction.notFound": "Attraktion nicht gefunden",

    // Location Map
    "location.title": "Unsere Standorte",
    "location.description": "Entdecken Sie, wo sich unsere Apartments befinden und planen Sie Ihre Reise.",
    "location.krakow": "Krakau",
    "location.wieliczka": "Wieliczka",
    "location.krakowInfo": "Zwei Apartments im Zentrum von Krakau",
    "location.wieliczkaInfo": "Ein Apartment in Wieliczka",

    // Attractions Section (Homepage)
    "attractions.title": "Entdecken Sie die Attraktionen Kleinpolens",
    "attractions.description": "Planen Sie ganz einfach Ihre ideale Reise, indem Sie ein Apartment auswählen und nahegelegene Orte erkunden.",
    "attractions.subtitle": "Ihre Reise beginnt hier",
    "attractions.button": "Attraktionen ansehen",

    // Testimonials
    "testimonials.title": "Was unsere Gäste sagen",

    // Footer
    "footer.contactUs": "Kontakt",
    "footer.quickLinks": "Schnelllinks",
    "footer.booking": "Buchen",
    "footer.description": "Luxus-Apartments zur Miete in Krakau und Wieliczka. Erleben Sie einen unvergesslichen Aufenthalt im Herzen Kleinpolens.",
    "footer.email.placeholder": "Ihre E-Mail",
    "footer.message.placeholder": "Nachricht (optional)",
    "footer.submit": "Anfrage senden",
    "footer.privacy": "Datenschutz",
    "footer.terms": "AGB",

    // Cookie Consent
    "cookie.message": "Diese Website verwendet Cookies für statistische und funktionale Zwecke. Durch die Nutzung stimmen Sie deren Verwendung gemäß unserer",
    "cookie.policy": "Datenschutzrichtlinie",
    "cookie.accept": "OK",

    // Admin Page Translations
    "admin.login.title": "Admin Login",
    "admin.login.password": "Passwort",
    "admin.login.button": "Anmelden",
    "admin.backToHome": "Zurück zur Startseite",
    "admin.dashboard.title": "Admin Dashboard",
    "admin.tab.overview": "Übersicht",
    "admin.tab.bookings": "Buchungen",
    "admin.tab.invoices": "Rechnungen",
    "admin.overview.apartmentTitle": "Apartment Übersicht",
    "admin.overview.totalBookings": "Gesamtbuchungen",
    "admin.overview.totalRevenue": "Gesamtumsatz",
    "admin.overview.apiIntegration": "API Integration (Mock)",
    "admin.overview.apiDescription": "Dieser Bereich würde sich in externe Buchungs-APIs (z.B. Booking.com, Airbnb) integrieren. Unten sind Mock-Buttons, um Aktionen zu simulieren.",
    "admin.overview.fetchBookings": "Neueste Buchungen abrufen",
    "admin.overview.syncPrices": "Preise synchronisieren",
    "admin.bookings.recentTitle": "Aktuelle Buchungen",
    "admin.bookings.bookingId": "Buchungs-ID",
    "admin.bookings.apartment": "Apartment",
    "admin.bookings.client": "Kunde",
    "admin.bookings.dates": "Daten",
    "admin.bookings.amount": "Betrag",
    "admin.bookings.status": "Status",
    "admin.invoices.generateTitle": "Rechnung generieren",
    "admin.invoices.clientName": "Kundenname",
    "admin.invoices.clientAddress": "Kundenadresse",
    "admin.invoices.serviceDescription": "Leistungsbeschreibung",
    "admin.invoices.amount": "Betrag (PLN)",
    "admin.invoices.issueDate": "Ausstellungsdatum",
    "admin.invoices.dueDate": "Fälligkeitsdatum",
    "admin.invoices.generateButton": "Rechnung generieren",
    "admin.invoices.generatedTitle": "Generierte Rechnung",
    "admin.invoices.invoiceNo": "Rechnungs-Nr.",
    "admin.invoices.downloadPdf": "PDF herunterladen",
  },
  uk: {
    // Navigation
    "nav.apartments": "Апартаменти",
    "nav.attractions": "Атракції",
    "nav.contact": "Контакт",
    "nav.gallery": "Галерея",
    "nav.book": "Забронювати",
    "nav.backToHome": "Повернутися на головну",

    // Hero Section
    "hero.title": "Розкішні Апартаменти",
    "hero.subtitle": "в Кракові та Велічці",
    "hero.scroll": "Прокрутити",

    // Apartments Overview
    "apartments.title": "Наші Апартаменти",
    "apartments.description": "Відкрийте для себе наші розкішні апартаменти в серці Кракова та чарівної Велічки. Ідеально підходить для короткої подорожі або тривалого перебування.",
    "apartments.krakow1.title": "Апартаменти в центрі Кракова",
    "apartments.krakow1.bedrooms": "2 спальні",
    "apartments.krakow1.price": "від 300 злотих/ніч",
    "apartments.krakow2.title": "Апартаменти Краків Казімеж",
    "apartments.krakow2.bedrooms": "1 спальня",
    "apartments.krakow2.price": "від 250 злотих/ніч",
    "apartments.wieliczka.title": "Апартаменти Велічка Сольні",
    "apartments.wieliczka.bedrooms": "3 спальні",
    "apartments.wieliczka.price": "від 400 злотих/ніч",
    "apartments.button": "дивитися деталі",

    // CTA Section
    "cta.title": "Забронюйте своє мрійне перебування",
    "cta.description": "Відчуйте розкіш і комфорт у наших апартаментах. Ідеальне місце для відпочинку та відкриття чарівності Малопольщі.",

    // Apartment Detail Page
    "apartment.back": "Назад",
    "apartment.titlePrefix": "Harold Apartments",
    "apartment.bedrooms": "Спальні",
    "apartment.guests": "Гості",
    "apartment.about": "Про апартаменти",
    "apartment.amenities": "Зручності",
    "apartment.wifi": "Швидкий Wi-Fi",
    "apartment.parking": "Приватна парковка",
    "apartment.kitchen": "Повністю обладнана кухня",
    "apartment.bedding": "Преміум постільна білизна",
    "apartment.attractionsNearby": "Атракції поблизу",
    "apartment.checkAvailability": "Перевірити наявність",
    "apartment.perNight": "за ніч",
    "apartment.bookNow": "Забронювати зараз",
    "apartment.notFound": "Апартаменти не знайдено",

    // Attraction Detail Page
    "attraction.back": "Назад",
    "attraction.titlePrefix": "Harold Apartments",
    "attraction.nearby": "Атракції поблизу",
    "attraction.placesToVisit": "Місця для відвідування",
    "attraction.location": "Розташування",
    "attraction.bookYourStay": "Забронюйте своє перебування",
    "attraction.bookYourStayDescription": "Відкрийте для себе всі ці місця, зупинившись у наших розкішних апартаментах",
    "attraction.seeApartments": "Переглянути апартаменти",
    "attraction.notFound": "Атракції не знайдено",

    // Location Map
    "location.title": "Наші Локації",
    "location.description": "Дізнайтеся, де знаходяться наші апартаменти та сплануйте свою подорож.",
    "location.krakow": "Краків",
    "location.wieliczka": "Велічка",
    "location.krakowInfo": "Два апартаменти в центрі Кракова",
    "location.wieliczkaInfo": "Один апартамент у Велічці",

    // Attractions Section (Homepage)
    "attractions.title": "Відкрийте для себе пам'ятки Малопольщі",
    "attractions.description": "Легко сплануйте свою ідеальну подорож, обравши апартаменти та досліджуючи прилеглі місця.",
    "attractions.subtitle": "Ваша подорож починається тут",
    "attractions.button": "дивитися атракції",

    // Testimonials
    "testimonials.title": "Що кажуть наші гості",

    // Footer
    "footer.contactUs": "Контакт",
    "footer.quickLinks": "Швидкі посилання",
    "footer.booking": "Забронювати",
    "footer.description": "Розкішні апартаменти в оренду в Кракові та Велічці. Відчуйте незабутнє перебування в серці Малопольщі.",
    "footer.email.placeholder": "Ваш email",
    "footer.message.placeholder": "Повідомлення (необов'язково)",
    "footer.submit": "Надіслати запит",
    "footer.privacy": "Політика конфіденційності",
    "footer.terms": "Умови використання",

    // Cookie Consent
    "cookie.message": "Цей сайт використовує файли cookie для статистичних та функціональних цілей. Використовуючи його, ви погоджуєтесь на їх використання відповідно до нашої",
    "cookie.policy": "політики конфіденційності",
    "cookie.accept": "OK",

    // Admin Page Translations
    "admin.login.title": "Вхід для адміністратора",
    "admin.login.password": "Пароль",
    "admin.login.button": "Увійти",
    "admin.backToHome": "Повернутися на головну",
    "admin.dashboard.title": "Панель адміністратора",
    "admin.tab.overview": "Огляд",
    "admin.tab.bookings": "Бронювання",
    "admin.tab.invoices": "Рахунки",
    "admin.overview.apartmentTitle": "Огляд апартаментів",
    "admin.overview.totalBookings": "Всього бронювань",
    "admin.overview.totalRevenue": "Загальний дохід",
    "admin.overview.apiIntegration": "Інтеграція API (Mock)",
    "admin.overview.apiDescription": "Цей розділ інтегруватиметься із зовнішніми API бронювання (наприклад, Booking.com, Airbnb). Нижче наведено макетні кнопки для імітації дій.",
    "admin.overview.fetchBookings": "Отримати останні бронювання",
    "admin.overview.syncPrices": "Синхронізувати ціни",
    "admin.bookings.recentTitle": "Останні бронювання",
    "admin.bookings.bookingId": "ID бронювання",
    "admin.bookings.apartment": "Апартаменти",
    "admin.bookings.client": "Клієнт",
    "admin.bookings.dates": "Дати",
    "admin.bookings.amount": "Сума",
    "admin.bookings.status": "Статус",
    "admin.invoices.generateTitle": "Створити рахунок",
    "admin.invoices.clientName": "Ім'я клієнта",
    "admin.invoices.clientAddress": "Адреса клієнта",
    "admin.invoices.serviceDescription": "Опис послуги",
    "admin.invoices.amount": "Сума (PLN)",
    "admin.invoices.issueDate": "Дата виставлення",
    "admin.invoices.dueDate": "Термін оплати",
    "admin.invoices.generateButton": "Створити рахунок",
    "admin.invoices.generatedTitle": "Створений рахунок",
    "admin.invoices.invoiceNo": "Номер рахунку",
    "admin.invoices.downloadPdf": "Завантажити PDF",
  },
  es: {
    // Navigation
    "nav.apartments": "Apartamentos",
    "nav.attractions": "Atracciones",
    "nav.contact": "Contacto",
    "nav.gallery": "Galería",
    "nav.book": "Reservar Ahora",
    "nav.backToHome": "Volver a la página principal",

    // Hero Section
    "hero.title": "Apartamentos de Lujo",
    "hero.subtitle": "en Cracovia y Wieliczka",
    "hero.scroll": "Desplazarse",

    // Apartments Overview
    "apartments.title": "Nuestros Apartamentos",
    "apartments.description": "Descubre nuestros apartamentos de lujo en el corazón de Cracovia y la encantadora Wieliczka. Perfecto para una escapada corta o una estancia más larga.",
    "apartments.krakow1.title": "Apartamento Centro de Cracovia",
    "apartments.krakow1.bedrooms": "2 dormitorios",
    "apartments.krakow1.price": "desde 300 PLN/noche",
    "apartments.krakow2.title": "Apartamento Cracovia Kazimierz",
    "apartments.krakow2.bedrooms": "1 dormitorio",
    "apartments.krakow2.price": "desde 250 PLN/noche",
    "apartments.wieliczka.title": "Apartamento Wieliczka Sal",
    "apartments.wieliczka.bedrooms": "3 dormitorios",
    "apartments.wieliczka.price": "desde 400 PLN/noche",
    "apartments.button": "ver detalles",

    // CTA Section
    "cta.title": "Reserve su estancia soñada",
    "cta.description": "Experimente el lujo y la comodidad en nuestros apartamentos. El lugar perfecto para relajarse y explorar los encantos de la Pequeña Polonia.",

    // Apartment Detail Page
    "apartment.back": "Volver",
    "apartment.titlePrefix": "Harold Apartments",
    "apartment.bedrooms": "Dormitorios",
    "apartment.guests": "Huéspedes",
    "apartment.about": "Sobre el Apartamento",
    "apartment.amenities": "Comodidades",
    "apartment.wifi": "Wi-Fi rápido",
    "apartment.parking": "Estacionamiento privado",
    "apartment.kitchen": "Cocina totalmente equipada",
    "apartment.bedding": "Ropa de cama premium",
    "apartment.attractionsNearby": "Atracciones Cercanas",
    "apartment.checkAvailability": "Comprobar Disponibilidad",
    "apartment.perNight": "por noche",
    "apartment.bookNow": "Reservar Ahora",
    "apartment.notFound": "Apartamento no encontrado",

    // Attraction Detail Page
    "attraction.back": "Volver",
    "attraction.titlePrefix": "Harold Apartments",
    "attraction.nearby": "Atracciones Cercanas",
    "attraction.placesToVisit": "Lugares para Visitar",
    "attraction.location": "Ubicación",
    "attraction.bookYourStay": "Reserve su Estancia",
    "attraction.bookYourStayDescription": "Descubra todos estos lugares alojándose en nuestros apartamentos de lujo",
    "attraction.seeApartments": "Ver Apartamentos",
    "attraction.notFound": "Atracción no encontrada",

    // Location Map
    "location.title": "Nuestras Ubicaciones",
    "location.description": "Descubra dónde se encuentran nuestros apartamentos y planifique su viaje.",
    "location.krakow": "Cracovia",
    "location.wieliczka": "Wieliczka",
    "location.krakowInfo": "Dos apartamentos en el centro de Cracovia",
    "location.wieliczkaInfo": "Un apartamento en Wieliczka",

    // Attractions Section (Homepage)
    "attractions.title": "Descubre las Atracciones de Pequeña Polonia",
    "attractions.description": "Planifica fácilmente tu viaje ideal eligiendo un apartamento y explorando lugares cercanos.",
    "attractions.subtitle": "Tu viaje comienza aquí",
    "attractions.button": "ver atracciones",

    // Testimonials
    "testimonials.title": "Lo que dicen nuestros huéspedes",

    // Footer
    "footer.contactUs": "Contacto",
    "footer.quickLinks": "Enlaces Rápidos",
    "footer.booking": "Reservar",
    "footer.description": "Apartamentos de lujo en alquiler en Cracovia y Wieliczka. Experimente una estancia inolvidable en el corazón de la Pequeña Polonia.",
    "footer.email.placeholder": "Su correo electrónico",
    "footer.message.placeholder": "Mensaje (opcional)",
    "footer.submit": "Enviar Consulta",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos y Condiciones",

    // Cookie Consent
    "cookie.message": "Este sitio utiliza cookies con fines estadísticos y funcionales. Al usarlo, usted acepta su uso de acuerdo con nuestra",
    "cookie.policy": "política de privacidad",
    "cookie.accept": "OK",

    // Admin Page Translations
    "admin.login.title": "Acceso de Administrador",
    "admin.login.password": "Contraseña",
    "admin.login.button": "Iniciar Sesión",
    "admin.backToHome": "Volver a Inicio",
    "admin.dashboard.title": "Panel de Administración",
    "admin.tab.overview": "Resumen",
    "admin.tab.bookings": "Reservas",
    "admin.tab.invoices": "Facturas",
    "admin.overview.apartmentTitle": "Resumen de Apartamentos",
    "admin.overview.totalBookings": "Total de Reservas",
    "admin.overview.totalRevenue": "Ingresos Totales",
    "admin.overview.apiIntegration": "Integración API (Simulada)",
    "admin.overview.apiDescription": "Esta sección se integraría con APIs de reserva externas (por ejemplo, Booking.com, Airbnb). A continuación se muestran botones de ejemplo para simular acciones.",
    "admin.overview.fetchBookings": "Obtener Últimas Reservas",
    "admin.overview.syncPrices": "Sincronizar Precios",
    "admin.bookings.recentTitle": "Reservas Recientes",
    "admin.bookings.bookingId": "ID de Reserva",
    "admin.bookings.apartment": "Apartamento",
    "admin.bookings.client": "Cliente",
    "admin.bookings.dates": "Fechas",
    "admin.bookings.amount": "Importe",
    "admin.bookings.status": "Estado",
    "admin.invoices.generateTitle": "Generar Factura",
    "admin.invoices.clientName": "Nombre del Cliente",
    "admin.invoices.clientAddress": "Dirección del Cliente",
    "admin.invoices.serviceDescription": "Descripción del Servicio",
    "admin.invoices.amount": "Importe (PLN)",
    "admin.invoices.issueDate": "Fecha de Emisión",
    "admin.invoices.dueDate": "Fecha de Vencimiento",
    "admin.invoices.generateButton": "Generar Factura",
    "admin.invoices.generatedTitle": "Factura Generada",
    "admin.invoices.invoiceNo": "Nº de Factura",
    "admin.invoices.downloadPdf": "Descargar PDF",
  },
};
