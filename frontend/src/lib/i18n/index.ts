export const locales = ["en", "th"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/**
 * Type guard verifying a route segment is a supported locale.
 */
export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
