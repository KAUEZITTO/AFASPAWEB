import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Junta classes do Tailwind de forma segura (ignora conflitos). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}