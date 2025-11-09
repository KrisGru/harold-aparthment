/*
  checkout util
  Description: Creates Stripe Checkout Session via Firebase Cloud Function.
  Required ENV (client): VITE_FUNCTIONS_BASE_URL (e.g., https://us-central1-<project>.cloudfunctions.net)
*/
export async function createCheckoutSession(params: {
  apartmentId: string;
  startDate: Date;
  endDate: Date;
  guestCount: number;
  extras?: Record<string, any>;
  priceHint?: number;
}): Promise<string> {
  const base = import.meta.env.VITE_FUNCTIONS_BASE_URL;
  if (!base) throw new Error("Brak konfiguracji funkcji (VITE_FUNCTIONS_BASE_URL)");
  const res = await fetch(`${base}/createCheckoutSession`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      apartmentId: params.apartmentId,
      startDate: params.startDate.toISOString(),
      endDate: params.endDate.toISOString(),
      guestCount: params.guestCount,
      extras: params.extras || {},
      priceHint: params.priceHint,
    }),
  });
  if (!res.ok) throw new Error(`Błąd tworzenia sesji: ${res.status}`);
  const data = await res.json();
  if (!data?.url) throw new Error("Brak adresu sesji w odpowiedzi");
  return data.url as string;
}
