"use client";

import React from "react";

export type SiteLang = "uz" | "kaa" | "en" | "ru";

interface LanguageSwitcherProps {
  value: SiteLang;
  onChange: (lang: SiteLang) => void;
}

const LANGUAGES: {
  code: SiteLang;
  label: string;
  shortLabel: string;
  flagSrc: string;
  flagAlt: string;
}[] = [
  {
    code: "uz",
    label: "O‘zbek",
    shortLabel: "UZ",
    flagSrc: "/flags/uz.svg",
    flagAlt: "O‘zbekiston bayrog‘i",
  },
  {
    code: "kaa",
    label: "Qoraqalpoq",
    shortLabel: "QQ",
    flagSrc: "/flags/kaa.svg",
    flagAlt: "Qoraqalpog‘iston bayrog‘i",
  },
  {
    code: "en",
    label: "Ingliz",
    shortLabel: "EN",
    flagSrc: "/flags/en.svg",
    flagAlt: "Ingliz tili bayrog‘i",
  },
  {
    code: "ru",
    label: "Rus",
    shortLabel: "RU",
    flagSrc: "/flags/ru.svg",
    flagAlt: "Rossiya bayrog‘i",
  },
];

export default function LanguageSwitcher({
  value,
  onChange,
}: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Sayt tilini tanlash"
      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white/95 p-1 shadow-sm backdrop-blur"
    >
      {LANGUAGES.map((lang) => {
        const active = value === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onChange(lang.code)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all sm:text-sm ${
              active
                ? "bg-teal-700 text-white shadow-sm"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <img
              src={lang.flagSrc}
              alt={lang.flagAlt}
              className="h-4 w-5 shrink-0 rounded-[2px] border border-black/15 object-cover"
            />
            <span className="hidden md:inline">{lang.label}</span>
            <span className="md:hidden">{lang.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}