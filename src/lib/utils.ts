import type { TCountry, TCountryListItem } from '@/types/types';

export const validateEmail = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export function getCookie(name: string, cookieHeader: string): string | undefined {
  if (!cookieHeader) return undefined;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1].trim()) : undefined;
}

export function setCookie(
  name: string,
  value: string,
  options?: { path?: string; maxAge?: number }
): void {
  if (typeof document === 'undefined') return;
  const path = options?.path ?? '/';
  const maxAge = options?.maxAge ?? 31536000;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=${path}; max-age=${maxAge}; SameSite=Lax`;
}

export const getFlagPath = (iso: string) => `/api/flag/${iso.toLowerCase()}`;

export const toCountryListItem = (c: TCountry): TCountryListItem => ({
  id: c.id,
  country: c.country,
  iso: c.iso,
  url: c.url,
  price: { amount: c.price.amount, symbol: c.price.symbol },
});
