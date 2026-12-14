import type { Locale } from "./index";
import en from "./elementPlus/en.json";

export const elementLocales = {
  en,
} satisfies Record<Locale, typeof en>;
