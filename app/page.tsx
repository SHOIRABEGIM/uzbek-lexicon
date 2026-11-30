"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import LanguageSwitcher, { type SiteLang } from "./LanguageSwitcher";
import { UI_TEXT } from "./lib/i18n";

type Word = {
  id: number;
  word: string;
  language: string;
  definition: string;
  category: string;
  severity: string;
  style: string;
  example: string | null;
  source: string | null;
  created_at: string;
  updated_at: string;
};

const LANG_STORAGE_KEY = "lingvolex_site_lang";

const emptyForm = {
  word: "",
  language: "Özbek",
  definition: "",
  category: "Aqliy qobiliyat",
  severity: "Örta",
  style: "Qöpol",
  example: "",
  source: "",
};

const categories = [
  "Aqliy qobiliyat",
  "Axloq",
  "Taşqi köriniş",
  "Xulq-atvor",
  "Ijtimoiy munosabat",
  "Boşqa",
];

const SPECIAL_CHARS = ["ö", "ğ", "ş", "ç", "ń", "á", "ú", "ı"];

// O'zbek va qoraqalpoq qo'shimchalari (yangi alifboga moslashtirilgan, uzunidan qisqasiga tartiblangan)
const SUFFIXES = [
  "adigan",
  "ydigan",
  "lashtir",
  "chilik",
  "çilik",
  "lantir",
  "lendir",
  "larcha",
  "şunos",
  "shunos",
  "parvar",
  "sevar",
  "ovlon",
  "maqta",
  "mekte",
  "guncha",
  "ğich",
  "g‘ich",
  "tacha",
  "imiz",
  "ımız",
  "lari",
  "gani",
  "kani",
  "qani",
  "aylik",
  "ayin",
  "eyin",
  "moqda",
  "yapti",
  "simon",
  "sifat",
  "ğina",
  "g‘ina",
  "ğoy",
  "g‘oy",
  "ıńız",
  "ińiz",
  "ingiz",
  "nıń",
  "niń",
  "dıń",
  "diń",
  "tıń",
  "tiń",
  "ning",
  "lash",
  "laş",
  "lant",
  "mand",
  "uvchi",
  "uvçi",
  "vchi",
  "vçi",
  "gach",
  "gaç",
  "kach",
  "kaç",
  "qach",
  "qaç",
  "kina",
  "qina",
  "raq",
  "rek",
  "ıraq",
  "irek",
  "roq",
  "day",
  "dek",
  "cha",
  "ça",
  "lab",
  "ov",
  "ala",
  "ta",
  "inchi",
  "inçi",
  "nchi",
  "nçi",
  "lar",
  "ler",
  "man",
  "men",
  "san",
  "miz",
  "mız",
  "siz",
  "sız",
  "sań",
  "seń",
  "gan",
  "gen",
  "kan",
  "ken",
  "qan",
  "mas",
  "may",
  "sin",
  "dı",
  "di",
  "tı",
  "ti",
  "mish",
  "miş",
  "dir",
  "tir",
  "giz",
  "qiz",
  "kiz",
  "ıń",
  "iń",
  "ing",
  "sı",
  "si",
  "nı",
  "ni",
  "ǵa",
  "ge",
  "ga",
  "ka",
  "qa",
  "ke",
  "da",
  "de",
  "ta",
  "te",
  "dan",
  "den",
  "tan",
  "ten",
  "lı",
  "li",
  "lıq",
  "lik",
  "loq",
  "sız",
  "siz",
  "shı",
  "şı",
  "shi",
  "şi",
  "chi",
  "çi",
  "las",
  "les",
  "la",
  "le",
  "lan",
  "len",
  "ma",
  "me",
  "ba",
  "be",
  "pa",
  "pe",
  "ıq",
  "ik",
  "iq",
  "uq",
  "ǵı",
  "gi",
  "ki",
  "qi",
  "sha",
  "şa",
  "she",
  "şe",
  "ǵan",
  "ǵay",
  "gey",
  "ar",
  "er",
  "ıp",
  "ip",
  "ib",
  "ish",
  "iş",
  "uv",
  "kor",
  "gar",
  "zor",
  "bop",
  "dor",
  "chan",
  "çan",
  "chil",
  "çil",
  "sa",
  "se",
  "ku",
  "mi",
  "ya",
  "oq",
  "yoq",
  "ham",
  "kim",
  "ım",
  "im",
  "ń",
  "ı",
  "i",
  "a",
  "y",
  "q",
  "k",
  "m",
  "n",
  "r",
  "b",
  "t",
  "u",
  "yu",
];

function toNewUzbekAlphabet(value: string): string {
  return value
    .replace(/Sh/g, "Ş")
    .replace(/sh/g, "ş")
    .replace(/Ch/g, "Ç")
    .replace(/ch/g, "ç")
    .replace(/O['’ʻ`‘]?/g, "Ö")
    .replace(/o['’ʻ`‘]?/g, "ö")
    .replace(/G['’ʻ`‘]?/g, "Ğ")
    .replace(/g['’ʻ`‘]?/g, "ğ");
}

function isUzbekLanguage(language: string): boolean {
  const norm = language.toLocaleLowerCase().trim();
  return norm === "özbek" || norm === "o‘zbek" || norm === "o'zbek" || norm === "o’zbek";
}

function formatUzbekField(language: string, value: string): string {
  return isUzbekLanguage(language) ? toNewUzbekAlphabet(value) : value;
}

function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase()
    .replace(/o['’ʻ`]?‘/g, "ö")
    .replace(/o['’ʻ`]/g, "ö")
    .replace(/g['’ʻ`]?‘/g, "ğ")
    .replace(/g['’ʻ`]/g, "ğ")
    .replace(/sh/g, "ş")
    .replace(/ch/g, "ç")
    .replace(/['’ʻ`]/g, "")
    .replace(/[.,!?;:()"«»—–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getSearchTerms(rawQuery: string): string[] {
  const clean = normalizeText(rawQuery);
  if (!clean) return [];

  const terms = new Set<string>([clean]);
  const words = clean.split(" ").filter(Boolean);

  for (const w of words) {
    terms.add(w);

    if (w.length >= 4) {
      for (const suffix of SUFFIXES) {
        if (w.endsWith(suffix) && w.length - suffix.length >= 3) {
          terms.add(w.slice(0, -suffix.length));
        }
      }
    }
  }

  return Array.from(terms);
}

function getSeverityBadge(severity: string): string {
  const norm = toNewUzbekAlphabet(severity);
  if (norm === "Kuçli" || norm === "Kuchli") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
  }
  if (norm === "Yengil") {
    return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
  }
  return "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
}

function getStyleBadge(style: string): string {
  const norm = toNewUzbekAlphabet(style);
  if (norm === "Vulgar") {
    return "bg-purple-50 text-purple-700 ring-1 ring-purple-200";
  }
  if (norm === "Kinoyali") {
    return "bg-sky-50 text-sky-700 ring-1 ring-sky-200";
  }
  if (norm === "Kamsituvçi" || norm === "Kamsituvchi") {
    return "bg-orange-50 text-orange-700 ring-1 ring-orange-200";
  }
  return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
}

export default function Home() {
  const [siteLang, setSiteLang] = useState<SiteLang>("uz");
  const [words, setWords] = useState<Word[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("Barchasi");
  const [category, setCategory] = useState("Barchasi");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const t = UI_TEXT[siteLang];

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as SiteLang | null;
    if (saved && ["uz", "kaa", "en", "ru"].includes(saved)) {
      setSiteLang(saved);
      document.documentElement.lang = saved === "kaa" ? "kaa" : saved;
    }
  }, []);

  function handleSiteLangChange(nextLang: SiteLang) {
    setSiteLang(nextLang);
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    document.documentElement.lang = nextLang === "kaa" ? "kaa" : nextLang;
  }

  async function loadWords() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("dictionary_entries")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setError(t.loadErrorPrefix + error.message);
    } else {
      setWords((data ?? []) as Word[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadWords();
  }, []);

  function insertSpecialChar(char: string) {
    if (showForm) {
      setForm((prev) => ({ ...prev, word: prev.word + char }));
    } else {
      setSearch((prev) => prev + char);
    }
  }

  async function saveWord(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.word.trim() || !form.definition.trim()) return;

    setSaving(true);
    setError("");

    const normalizedLang = isUzbekLanguage(form.language) ? "Özbek" : form.language;

    const payload = {
      word: formatUzbekField(normalizedLang, form.word.trim()),
      language: normalizedLang,
      definition: formatUzbekField(normalizedLang, form.definition.trim()),
      category: toNewUzbekAlphabet(form.category),
      severity: toNewUzbekAlphabet(form.severity),
      style: toNewUzbekAlphabet(form.style),
      example: form.example.trim()
        ? formatUzbekField(normalizedLang, form.example.trim())
        : null,
      source: form.source.trim()
        ? formatUzbekField(normalizedLang, form.source.trim())
        : null,
      updated_at: new Date().toISOString(),
    };

    const result =
      editingId !== null
        ? await supabase.from("dictionary_entries").update(payload).eq("id", editingId)
        : await supabase.from("dictionary_entries").insert(payload);

    if (result.error) {
      setError(t.saveErrorPrefix + result.error.message);
    } else {
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadWords();
    }

    setSaving(false);
  }

  function editWord(item: Word) {
    const normalizedLang = isUzbekLanguage(item.language) ? "Özbek" : item.language;

    setForm({
      word: formatUzbekField(normalizedLang, item.word),
      language: normalizedLang,
      definition: formatUzbekField(normalizedLang, item.definition),
      category: toNewUzbekAlphabet(item.category),
      severity: toNewUzbekAlphabet(item.severity),
      style: toNewUzbekAlphabet(item.style),
      example: item.example ? formatUzbekField(normalizedLang, item.example) : "",
      source: item.source ? formatUzbekField(normalizedLang, item.source) : "",
    });

    setEditingId(item.id);
    setShowForm(true);
    window.scrollTo({ top: 180, behavior: "smooth" });
  }

  async function deleteWord(id: number) {
    if (!window.confirm(t.deleteConfirm)) return;

    setError("");

    const { error } = await supabase
      .from("dictionary_entries")
      .delete()
      .eq("id", id);

    if (error) {
      setError(t.deleteErrorPrefix + error.message);
    } else {
      await loadWords();
    }
  }

  const searchTerms = getSearchTerms(search);

  const filteredWords = words.filter((item) => {
    const wordNorm = normalizeText(item.word);
    const defNorm = normalizeText(item.definition);
    const exNorm = normalizeText(item.example ?? "");

    const matchesSearch =
      searchTerms.length === 0 ||
      searchTerms.some(
        (term) =>
          wordNorm.includes(term) ||
          defNorm.includes(term) ||
          exNorm.includes(term)
      );

    const matchesLang =
      language === "Barchasi" ||
      (language === "Özbek"
        ? isUzbekLanguage(item.language)
        : item.language === language);

    const matchesCategory =
      category === "Barchasi" ||
      toNewUzbekAlphabet(item.category) === toNewUzbekAlphabet(category);

    return matchesSearch && matchesLang && matchesCategory;
  });

  const hasActiveFilters =
    search.trim() !== "" || language !== "Barchasi" || category !== "Barchasi";

  const stats = [
    {
      title: t.totalUnits,
      value: words.length,
      accent: "border-l-4 border-l-teal-600",
      numColor: "text-slate-900",
    },
    {
      title: t.uzbekLang,
      value: words.filter((w) => isUzbekLanguage(w.language)).length,
      accent: "border-l-4 border-l-sky-600",
      numColor: "text-sky-700",
    },
    {
      title: t.karakalpakLang,
      value: words.filter((w) => w.language === "Qoraqalpoq").length,
      accent: "border-l-4 border-l-emerald-600",
      numColor: "text-emerald-700",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#112236]/95 text-white shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-wider sm:text-2xl">
              {t.siteTitle}
              <span className="text-teal-400">LEX</span>
            </h1>
            <p className="truncate text-xs text-slate-300">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden text-xs text-slate-300 xl:inline">
              {t.topBannerLangs}
            </span>
            <LanguageSwitcher value={siteLang} onChange={handleSiteLangChange} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <section className="rounded-2xl bg-gradient-to-r from-[#142a47] via-[#1b495c] to-[#22747a] px-6 py-8 text-white shadow-sm sm:px-8 sm:py-10">
          <p className="mb-2 text-xs font-semibold tracking-[0.22em] text-teal-200 uppercase">
            {t.badge}
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-100/90 sm:text-base">
            {t.description}
          </p>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.title}
              className={`flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-xs ${item.accent}`}
            >
              <p className="text-sm font-medium text-slate-600">{item.title}</p>
              <span className={`text-2xl font-bold tabular-nums sm:text-3xl ${item.numColor}`}>
                {item.value}
              </span>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {t.dictionaryTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {t.dictionarySubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
                setShowForm(!showForm);
              }}
              className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.99]"
            >
              {t.addUnit}
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {showForm && (
            <form
              onSubmit={saveWord}
              className="mt-6 grid gap-4 rounded-2xl border border-teal-100 bg-slate-50/90 p-5 sm:grid-cols-2"
            >
              <div className="flex items-center justify-between sm:col-span-2">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {editingId !== null ? t.formEditTitle : t.formAddTitle}
                </h3>
                <button
                  type="button"
                  aria-label={t.cancelButton}
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                  className="rounded-lg px-2.5 py-1 text-sm text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
                >
                  ✕
                </button>
              </div>

              <input
                required
                placeholder={t.wordPlaceholder}
                value={form.word}
                onChange={(e) => setForm({ ...form, word: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />

              <select
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              >
                <option value="Özbek">Özbek</option>
                <option value="Qoraqalpoq">Qoraqalpoq</option>
              </select>

              <textarea
                required
                placeholder={t.definitionPlaceholder}
                value={form.definition}
                onChange={(e) => setForm({ ...form, definition: e.target.value })}
                className="min-h-24 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 sm:col-span-2"
              />

              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                >
                  <option value="Yengil">Yengil</option>
                  <option value="Örta">Örta</option>
                  <option value="Kuçli">Kuçli</option>
                </select>

                <select
                  value={form.style}
                  onChange={(e) => setForm({ ...form, style: e.target.value })}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                >
                  <option value="Qöpol">Qöpol</option>
                  <option value="Kamsituvçi">Kamsituvçi</option>
                  <option value="Kinoyali">Kinoyali</option>
                  <option value="Vulgar">Vulgar</option>
                </select>
              </div>

              <textarea
                placeholder={t.examplePlaceholder}
                value={form.example}
                onChange={(e) => setForm({ ...form, example: e.target.value })}
                className="min-h-20 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />

              <textarea
                placeholder={t.sourcePlaceholder}
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                className="min-h-20 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />

              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <button
                  disabled={saving}
                  type="submit"
                  className="rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
                >
                  {saving ? t.savingButton : t.saveButton}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  {t.cancelButton}
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 space-y-3">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-3.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
                {search && (
                  <button
                    type="button"
                    aria-label="Tozalash"
                    onClick={() => setSearch("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    ✕
                  </button>
                )}
              </div>

              <select
                aria-label="Til filtri"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 md:col-span-3"
              >
                <option value="Barchasi">{t.allOption}</option>
                <option value="Özbek">Özbek</option>
                <option value="Qoraqalpoq">Qoraqalpoq</option>
              </select>

              <select
                aria-label="Mavzu filtri"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15 md:col-span-3"
              >
                <option value="Barchasi">{t.allOption}</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {SPECIAL_CHARS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => insertSpecialChar(ch)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                  >
                    {ch}
                  </button>
                ))}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setLanguage("Barchasi");
                    setCategory("Barchasi");
                  }}
                  className="text-xs font-medium text-teal-700 hover:underline"
                >
                  Filtrlarni tozalash
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase">
                <tr>
                  {t.tableHeaders.map((heading) => (
                    <th key={heading} className="px-4 py-3.5">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-slate-500">
                      {t.loadingText}
                    </td>
                  </tr>
                ) : (
                  filteredWords.map((item) => {
                    const displayLang = isUzbekLanguage(item.language)
                      ? "Özbek"
                      : item.language;
                    const displayCategory = toNewUzbekAlphabet(item.category);
                    const displaySeverity = toNewUzbekAlphabet(item.severity);
                    const displayStyle = toNewUzbekAlphabet(item.style);

                    return (
                      <tr
                        key={item.id}
                        className="align-top transition hover:bg-slate-50/90"
                      >
                        <td className="px-4 py-3.5 font-semibold text-slate-900">
                          {formatUzbekField(item.language, item.word)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap text-slate-700">
                          {displayLang}
                        </td>
                        <td className="max-w-sm px-4 py-3.5 leading-6 text-slate-700">
                          {formatUzbekField(item.language, item.definition)}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap text-slate-700">
                          {displayCategory}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getSeverityBadge(
                              displaySeverity
                            )}`}
                          >
                            {displaySeverity}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStyleBadge(
                              displayStyle
                            )}`}
                          >
                            {displayStyle}
                          </span>
                        </td>
                        <td className="max-w-xs px-4 py-3.5 text-slate-600">
                          {item.example ? (
                            formatUzbekField(item.language, item.example)
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>
                        <td className="max-w-xs px-4 py-3.5 text-slate-600">
                          {item.source ? (
                            formatUzbekField(item.language, item.source)
                          ) : (
                            <span className="text-slate-300">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => editWord(item)}
                              className="rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                            >
                              {t.editButton}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteWord(item.id)}
                              className="rounded-lg border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
                            >
                              {t.deleteButton}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>

            {!loading && filteredWords.length === 0 && (
              <p className="py-12 text-center text-sm text-slate-500">
                {t.emptyText}
              </p>
            )}
          </div>

          <p className="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
            {t.foundCountLabel}: {filteredWords.length}
          </p>
        </section>

        <footer className="py-8 text-center text-xs leading-6 text-slate-500 sm:text-sm">
          {t.footerLine1}
          <br />
          {t.footerCopyright}
        </footer>
      </main>
    </div>
  );
}