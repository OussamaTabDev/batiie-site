"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Languages } from "lucide-react";
import { dict, type Dict, type Lang } from "@/lib/i18n";

type LangContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dict;
  setLang: (lang: Lang) => void;
};

const LangContext = createContext<LangContextValue | null>(null);

const COOKIE = "batiie-lang";
const STORAGE = "batiie-lang";

function persist(lang: Lang) {
  try {
    localStorage.setItem(STORAGE, lang);
    document.cookie = `${COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* storage unavailable — language still works for the session */
  }
}

/**
 * Client-side language provider. The server renders the language that is
 * stored in the cookie (see layout.tsx / page.tsx), so the very first paint
 * already has the right direction; this provider keeps it in sync afterwards
 * (html lang/dir, <title>, meta description, persistence).
 */
export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: ReactNode;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);

  // The cookie decides the server render, so it is authoritative.
  // Storage only mirrors it (they are written together on every toggle);
  // if they ever diverge, re-sync storage to what the server rendered.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE);
      if (saved !== initialLang) localStorage.setItem(STORAGE, initialLang);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reflect the active language on the document.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    const d = dict[lang];
    document.title = d.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", d.meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", d.meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", d.meta.description);
    if (lang !== initialLang) persist(lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <LangContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        t: dict[lang],
        setLang,
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/** Accessible skip link, localized. */
export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      className="sr-only z-[60] focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-lg focus:bg-borange focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      {t.skip}
    </a>
  );
}

/** EN ⇄ AR switch shown in the navigation. */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, t, setLang } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "ar" : "en")}
      aria-label={t.nav.switchTo}
      title={t.nav.switchTo}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white ${className}`}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span
        className={`text-[13px] font-semibold ${
          lang === "en" ? "font-arabic" : ""
        }`}
      >
        {t.nav.otherLang}
      </span>
    </button>
  );
}
