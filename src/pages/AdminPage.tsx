import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home, Settings, FileText, CalendarDays, DollarSign } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSync } from "@/contexts/SyncContext";
import { CalendarManager } from "@/components/admin/CalendarManager";

const OverviewTab: React.FC = () => {
  const { t } = useLanguage();
  const { lastSyncAtByApartment, syncError } = useSync();

  return (
    <div>
      <h1 className="text-4xl font-light uppercase tracking-[0.15em] mb-8">{t("admin.dashboard.title")}</h1>
      <h2 className="text-2xl font-light uppercase tracking-[0.1em] mb-6">Przegląd</h2>
      {syncError && <div className="text-xs text-red-600 mb-4">Błąd: {syncError}</div>}
      <div className="text-sm text-black/60">Ostatnie synchronizacje: {Object.entries(lastSyncAtByApartment).length || 0}</div>

      <div className="mt-8 p-6 border border-black/10 bg-white">
        <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-4">Quick Stats</h3>
        <ul className="list-disc list-inside text-black/70 space-y-2">
          <li>Łączna liczba apartamentów: 3</li>
          <li>Aktywne rezerwacje: —</li>
          <li>Miesięczny przychód: —</li>
        </ul>
      </div>
    </div>
  );
};

const ApartmentsTab: React.FC = () => {
  const { t } = useLanguage();
  const { urlsByApartment, setApartmentICalUrls, syncNow, lastSyncAtByApartment } = useSync();
  const apartmentIds = ["krakow1", "krakow2", "wieliczka"];

  return (
    <div>
      <h1 className="text-4xl font-light uppercase tracking-[0.15em] mb-8">Apartamenty</h1>
      {apartmentIds.map((id) => {
        const urls = urlsByApartment[id] || { airbnb: "", booking: "" } as any;
        return (
          <div key={id} className="mb-10 p-6 border border-black/10 bg-white">
            <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-4">{id}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <label className="text-sm uppercase tracking-wider">
                Booking.com iCal URL
                <input
                  className="mt-2 w-full p-3 border border-black/10"
                  placeholder="https://..."
                  value={urls.booking || ""}
                  onChange={(e) => setApartmentICalUrls(id, { booking: e.target.value })}
                />
                <div className="text-[11px] text-black/50 mt-1">// Paste your Booking.com iCal link here</div>
              </label>
              <label className="text-sm uppercase tracking-wider">
                Airbnb iCal URL
                <input
                  className="mt-2 w-full p-3 border border-black/10"
                  placeholder="https://..."
                  value={urls.airbnb || ""}
                  onChange={(e) => setApartmentICalUrls(id, { airbnb: e.target.value })}
                />
                <div className="text-[11px] text-black/50 mt-1">// Paste your Airbnb iCal link here</div>
              </label>
            </div>
            <div className="flex gap-3 mb-6">
              <button onClick={() => syncNow(id)} className="bg-white border border-black/10 px-6 py-3 text-sm uppercase tracking-wider">Synchronizuj teraz</button>
              {lastSyncAtByApartment[id] && (
                <div className="text-xs text-black/60 self-center">Ostatnia synchronizacja: {new Date(lastSyncAtByApartment[id]!).toLocaleString()}</div>
              )}
            </div>
            <CalendarManager apartmentId={id} />
          </div>
        );
      })}
    </div>
  );
};

export const AdminPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("overview"); // 'overview', 'apartments', 'bookings', 'invoices'

  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@example.com";
  const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "adminpassword";

  const handleLogin = () => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert("Incorrect email or password!");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="bg-stone-100 p-8 shadow-lg w-full max-w-md text-center border border-black/10">
          <h1 className="text-3xl font-light uppercase tracking-[0.2em] mb-6">{t("admin.login.title")}</h1>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-black/10 mb-4 focus:outline-none focus:ring-1 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder={t("admin.login.password")}
            className="w-full p-3 border border-black/10 mb-4 focus:outline-none focus:ring-1 focus:ring-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            onClick={handleLogin}
            className="w-full bg-black text-white px-8 py-3 text-sm uppercase tracking-wider hover:bg-black/90 transition-colors"
          >
            {t("admin.login.button")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm uppercase tracking-wider">{t("admin.backToHome")}</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="text-2xl">🐸</div>
            <div className="text-sm uppercase tracking-[0.3em]">{t("apartment.titlePrefix")} Admin</div>
          </div>
        </div>
      </div>

      <div className="pt-24 max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:w-1/5 bg-stone-100 p-6 border border-black/10">
          <h2 className="text-xl font-light uppercase tracking-[0.1em] mb-6">Navigation</h2>
          <nav className="flex flex-col gap-2">
            <button
              className={`flex items-center gap-3 p-3 text-left text-sm uppercase tracking-wider hover:bg-black/5 transition-colors ${
                activeTab === "overview" ? "bg-black text-white" : "text-black/70"
              }`}
              onClick={() => setActiveTab("overview")}
            >
              <Settings size={16} /> {t("admin.tab.overview")}
            </button>
            <button
              className={`flex items-center gap-3 p-3 text-left text-sm uppercase tracking-wider hover:bg-black/5 transition-colors ${
                activeTab === "apartments" ? "bg-black text-white" : "text-black/70"
              }`}
              onClick={() => setActiveTab("apartments")}
            >
              <Home size={16} /> Apartments
            </button>
            <button
              className={`flex items-center gap-3 p-3 text-left text-sm uppercase tracking-wider hover:bg-black/5 transition-colors ${
                activeTab === "bookings" ? "bg-black text-white" : "text-black/70"
              }`}
              onClick={() => setActiveTab("bookings")}
            >
              <CalendarDays size={16} /> {t("admin.tab.bookings")}
            </button>
            <button
              className={`flex items-center gap-3 p-3 text-left text-sm uppercase tracking-wider hover:bg-black/5 transition-colors ${
                activeTab === "invoices" ? "bg-black text-white" : "text-black/70"
              }`}
              onClick={() => setActiveTab("invoices")}
            >
              <FileText size={16} /> {t("admin.tab.invoices")}
            </button>
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="lg:w-4/5 bg-stone-100 p-8 border border-black/10">
          {activeTab === "overview" && (
            <OverviewTab />
          )}

          {activeTab === "apartments" && (
            <ApartmentsTab />
          )}

          {activeTab === "bookings" && (
            <div>
              <h1 className="text-4xl font-light uppercase tracking-[0.15em] mb-8">{t("admin.dashboard.title")}</h1>
              <h2 className="text-2xl font-light uppercase tracking-[0.1em] mb-6">{t("admin.bookings.recentTitle")}</h2>
              <p className="text-black/70">Placeholder for bookings list and management.</p>
              <div className="mt-8 p-6 border border-black/10 bg-white">
                <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-4">Booking Details</h3>
                <ul className="list-disc list-inside text-black/70 space-y-2">
                  <li>Booking ID: B001, Client: John Doe, Dates: 2025-01-10 - 2025-01-15</li>
                  <li>Booking ID: B002, Client: Jane Smith, Dates: 2025-02-01 - 2025-02-05</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "invoices" && (
            <div>
              <h1 className="text-4xl font-light uppercase tracking-[0.15em] mb-8">{t("admin.dashboard.title")}</h1>
              <h2 className="text-2xl font-light uppercase tracking-[0.1em] mb-6">{t("admin.invoices.generateTitle")}</h2>
              <p className="text-black/70">Placeholder for invoice generation form.</p>
              <div className="mt-8 p-6 border border-black/10 bg-white">
                <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-4">Invoice Form</h3>
                <p className="text-black/70">Form fields for client name, amount, dates, etc.</p>
                <button className="mt-4 bg-black text-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-black/90 transition-colors">
                  Generate Invoice
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
