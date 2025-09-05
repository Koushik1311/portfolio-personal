import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Playfair_Display } from "next/font/google";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const playfair = Playfair_Display({
  subsets: ["latin"],
});
