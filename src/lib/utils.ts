import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWhatsAppUrl(phone?: string | null, message?: string): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d]/g, "");
  if (!cleaned) return null;
  const normalized = cleaned.startsWith("0") ? `62${cleaned.slice(1)}` : cleaned;
  const encoded = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${normalized}${encoded}`;
}
