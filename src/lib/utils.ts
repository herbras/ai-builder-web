import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * `cn` — merge conditional class names and de-dupe conflicting Tailwind
 * utilities (last one wins). This is the convention every Aceternity /
 * shadcn component expects, so ported components can use `cn(...)` as-is.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
