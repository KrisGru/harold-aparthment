import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import { ApartmentsOverviewSection } from "@/sections/ApartmentsOverviewSection";
import { CtaSection } from "@/sections/CtaSection";
import { LocationMapSection } from "@/sections/LocationMapSection";
import { AttractionsSection } from "@/sections/AttractionsSection";
import { AttractionsMapSection } from "@/sections/AttractionsMapSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { Footer } from "@/sections/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ReservationProvider } from "@/contexts/ReservationContext";
import { SyncProvider } from "@/contexts/SyncContext";
import { StartModal } from "@/components/modals/StartModal";
import { ApartmentDetail } from "@/pages/ApartmentDetail";
import { AttractionDetailPage } from "@/pages/AttractionDetailPage";
import { AdminPage } from "@/pages/AdminPage";

const HomePage = () => (
  <>
    <Header />
    <HeroSection />
    <ApartmentsOverviewSection />
    <CtaSection />
    <AttractionsSection />
    <TestimonialsSection />
    <Footer />
  </>
);

export const App = () => {
  return (
    <LanguageProvider>
      <ReservationProvider>
        <SyncProvider>
          <Router>
            <div className="bg-white text-black min-h-screen overflow-x-hidden">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/apartment/:id" element={<ApartmentDetail />} />
                <Route path="/attraction/:id" element={<AttractionDetailPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
              <CookieConsent />
              <StartModal />
            </div>
          </Router>
        </SyncProvider>
      </ReservationProvider>
    </LanguageProvider>
  );
};
