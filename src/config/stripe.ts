/*
  Stripe config
  Description: Exposes publishable key from env for frontend SDK usage if needed.
  ENV:
  - VITE_STRIPE_PUBLISHABLE_KEY // Paste your Stripe Publishable Key here
*/
export const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined;
