/*
  CalendarManager (Admin)
  Description: Airbnb-like pricing manager for a single apartment. Select date range, set base price (6 guests), auto guest multipliers, min stay.
  Persists rules via Cloud Function upsertPricingRule.
*/
import React, { useMemo, useState } from "react";
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css";

const multipliers = [
  { guests: 8, factor: 1.10 },
  { guests: 7, factor: 1.05 },
  { guests: 6, factor: 1.00 },
  { guests: 5, factor: 0.95 },
  { guests: 4, factor: 0.90 },
  { guests: 3, factor: 0.85 },
  { guests: 2, factor: 0.80 },
];

const FUNC_BASE = import.meta.env.VITE_FUNCTIONS_BASE_URL as string | undefined;

export const CalendarManager: React.FC<{ apartmentId: string }> = ({ apartmentId }) => {
  const [range, setRange] = useState<[Date | null, Date | null] | null>(null);
  const [basePrice, setBasePrice] = useState<number>(300);
  const [minStay, setMinStay] = useState<number>(2);
  const [saving, setSaving] = useState(false);

  const preview = useMemo(() => {
    return multipliers.map((m) => ({ guests: m.guests, price: Math.round((basePrice || 0) * m.factor) }));
  }, [basePrice]);

  const onChange = (val: any) => {
    if (Array.isArray(val)) setRange([val[0], val[1]]);
  };

  const save = async () => {
    if (!FUNC_BASE) return alert("Brak konfiguracji funkcji");
    if (!range || !range[0] || !range[1]) return alert("Wybierz zakres dat");
    setSaving(true);
    try {
      const res = await fetch(`${FUNC_BASE}/upsertPricingRule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apartmentId,
          startDate: range[0].toISOString(),
          endDate: range[1].toISOString(),
          basePrice,
          minStay,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      alert("Zapisano zasady cenowe");
    } catch (e: any) {
      alert(`Błąd zapisu: ${e?.message || e}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border border-black/10 bg-white p-6">
      <h3 className="text-xl font-light uppercase tracking-[0.1em] mb-4">Kalendarz cen ({apartmentId})</h3>
      <div className="mb-4">
        <Calendar selectRange className="apartment-calendar" onChange={onChange} value={range as any} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <label className="text-sm uppercase tracking-wider">
          Cena bazowa (6 os.)
          <input type="number" className="mt-2 w-full border border-black/10 p-3" value={basePrice} onChange={(e) => setBasePrice(parseInt(e.target.value || "0", 10))} />
        </label>
        <label className="text-sm uppercase tracking-wider">
          Minimalny pobyt
          <input type="number" min={1} className="mt-2 w-full border border-black/10 p-3" value={minStay} onChange={(e) => setMinStay(parseInt(e.target.value || "1", 10))} />
        </label>
        <div className="text-sm text-black/60">
          Automatyczne mnożniki:
          <ul className="list-disc list-inside">
            {multipliers.map((m) => (
              <li key={m.guests}>{m.guests} gości → {Math.round(m.factor * 100 - 100)}%</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mb-4">
        <div className="text-sm uppercase tracking-wider mb-2">Podgląd cen</div>
        <div className="grid grid-cols-2 md:grid-cols-7 gap-2 text-sm">
          {preview.map((p) => (
            <div key={p.guests} className="p-3 border border-black/10 bg-stone-50 text-center">{p.guests} os.: {p.price} PLN</div>
          ))}
        </div>
      </div>
      <button onClick={save} disabled={saving} className="bg-black text-white px-6 py-3 text-sm uppercase tracking-wider disabled:opacity-50">
        Zapisz
      </button>
    </div>
  );
};
