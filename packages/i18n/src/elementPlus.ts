import type { Locale } from "./index";
import zhCn from "./elementPlus/zhCn.json";
import en from "./elementPlus/en.json";
import ta from "./elementPlus/ta.json";

export const elementLocales = {
  "zh-CN": zhCn, en, ta,
} satisfies Record<Locale, typeof en>;
