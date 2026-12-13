"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
const LangContext = createContext<{ lang: Lang; toggle: () => void } | null>(null);
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  return <LangContext.Provider value={{ lang, toggle: () => setLang(l => l === "es" ? "en" : "es") }}>{children}</LangContext.Provider>;
}
export function useLang() { const ctx = useContext(LangContext); if (!ctx) throw new Error("useLang"); return ctx; }
