import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export * from "./call-all";
export * from "./use-double-check";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
