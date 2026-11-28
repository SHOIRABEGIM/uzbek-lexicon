"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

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

const emptyForm = {
  word: "",
  language: "O‘zbek",
  definition: "",
  category: "Aqliy qobiliyat",
  severity: "O‘rta",
  style: "Qo‘pol",
  example: "",
  source: "",
};

const categories = [
  "Aqliy qobiliyat",
  "Axloq",
  "Tashqi ko‘rinish",
  "Xulq-atvor",
  "Ijtimoiy munosabat",
  "Boshqa",
];

// O'zbek va qoraqalpoq tillarida ko'p uchraydigan qo'shimchalar (uzunidan qisqasiga)
const SUFFIXES = [
  "larning", "larni", "larga", "larda", "lardan",
  "lerning", "lerni", "lerga", "lerde", "lerden",
  "ning", "dagi", "dagı", "dan", "tan", "den", "ten",
  "lar", "ler", "ni", "ga", "ka", "ge", "ke", "da", "ta", "de", "te",
  "man", "san", "miz", "siz", "men", "sen", "biz", "sizler",
  "im", "ing", "ngiz", "ımız", "imiz", "ıngız", "ingiz",
];

function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase()
    .replace(/['’ʻ`]/g, "‘")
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

    if (w.length > 4) {
      for (const suffix of SUFFIXES) {
        if (w.endsWith(suffix) && w.length - suffix.length >= 3) {
          terms.add(w.slice(0, -suffix.length));
        }
      }

      if (w.length > 5) {
        terms.add(w.slice(0, -2));
      }
    }
  }

  return Array.from(terms);
}

export default function Home() {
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

  async function loadWords() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("dictionary_entries")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setError("Yuklashda xatolik: " + error.message);
    } else {
      setWords((data ?? []) as Word[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadWords();
  }, []);

  async function saveWord(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.word.trim() || !form.definition.trim()) return;

    setSaving(true);
    setError("");

    const payload = {
      word: form.word.trim(),
      language: form.language,
      definition: form.definition.trim(),
      category: form.category,
      severity: form.severity,
      style: form.style,
      example: form.example.trim() || null,
      source: form.source.trim() || null,
      updated_at: new Date().toISOString(),
    };

    const result =
      editingId !== null
        ? await supabase.from("dictionary_entries").update(payload).eq("id", editingId)
        : await supabase.from("dictionary_entries").insert(payload);

    if (result.error) {
      setError("Saqlashda xatolik: " + result.error.message);
    } else {
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadWords();
    }

    setSaving(false);
  }

  function editWord(item: Word) {
    setForm({
      word: item.word,
      language: item.language,
      definition: item.definition,
      category: item.category,
      severity: item.severity,
      style: item.style,
      example: item.example ?? "",
      source: item.source ?? "",
    });

    setEditingId(item.id);
    setShowForm(true);
  }

  async function deleteWord(id: number) {
    if (!window.confirm("Ushbu birlikni o‘chirmoqchimisiz?")) return;

    setError("");

    const { error } = await supabase
      .from("dictionary_entries")
      .delete()
      .eq("id", id);

    if (error) {
      setError("O‘chirishda xatolik: " + error.message);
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

    return (
      matchesSearch &&
      (language === "Barchasi" || item.language === language) &&
      (category === "Barchasi" || item.category === category)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-[#142541] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold tracking-wider">
              LINGVO<span className="text-teal-400">LEX</span>
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              Elektron lingvistik lug‘at
            </p>
          </div>
          <div className="hidden text-sm text-slate-300 sm:block">
            O‘zbek va qoraqalpoq tillari
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">
        <section className="rounded-2xl bg-gradient-to-r from-[#18365d] to-[#24747b] px-8 py-14 text-white shadow-md">
          <p className="mb-4 text-sm font-semibold tracking-[3px] text-teal-300">
            ILMIY-LINGVISTIK LOYIHA
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Haqoratli birliklar bazasi
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            O‘zbek va qoraqalpoq tillaridagi haqoratli birliklarning
            ilmiy izohi, semantik xususiyatlari va mavzuviy tasnifi.
          </p>
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            { title: "Jami birliklar", value: words.length },
            {
              title: "O‘zbek tili",
              value: words.filter((w) => w.language === "O‘zbek").length,
            },
            {
              title: "Qoraqalpoq tili",
              value: words.filter((w) => w.language === "Qoraqalpoq").length,
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{item.title}</p>
              <h3 className="mt-3 text-3xl font-bold text-teal-700">
                {item.value}
              </h3>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold">Elektron lug‘at</h2>
              <p className="mt-2 text-sm text-slate-500">
                Lug‘aviy birliklarni qidirish va tasniflash
              </p>
            </div>

            <button
              onClick={() => {
                setForm(emptyForm);
                setEditingId(null);
                setShowForm(!showForm);
              }}
              className="rounded-lg bg-teal-700 px-5 py-3 font-medium text-white hover:bg-teal-800"
            >
              + Yangi birlik
            </button>
          </div>

          {error && (
            <p className="mt-5 rounded-lg bg-red-50 p-4 text-red-700">
              {error}
            </p>
          )}

          {showForm && (
            <form onSubmit={saveWord} className="mt-7 grid gap-4 rounded-xl bg-slate-50 p-5 sm:grid-cols-2">
              <h3 className="text-lg font-bold sm:col-span-2">
                {editingId !== null ? "Birlikni tahrirlash" : "Yangi birlik kiritish"}
              </h3>

              <input required placeholder="Lug‘aviy birlik" value={form.word}
                onChange={(e) => setForm({ ...form, word: e.target.value })}
                className="rounded-lg border p-3" />

              <select value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
                className="rounded-lg border p-3">
                <option>O‘zbek</option>
                <option>Qoraqalpoq</option>
              </select>

              <textarea required placeholder="Ilmiy izoh" value={form.definition}
                onChange={(e) => setForm({ ...form, definition: e.target.value })}
                className="min-h-28 rounded-lg border p-3 sm:col-span-2" />

              <select value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="rounded-lg border p-3">
                {categories.map((item) => <option key={item}>{item}</option>)}
              </select>

              <select value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value })}
                className="rounded-lg border p-3">
                <option>Yengil</option>
                <option>O‘rta</option>
                <option>Kuchli</option>
              </select>

              <select value={form.style}
                onChange={(e) => setForm({ ...form, style: e.target.value })}
                className="rounded-lg border p-3">
                <option>Qo‘pol</option>
                <option>Kamsituvchi</option>
                <option>Kinoyali</option>
                <option>Vulgar</option>
              </select>

              <textarea placeholder="Misol" value={form.example}
                onChange={(e) => setForm({ ...form, example: e.target.value })}
                className="min-h-24 rounded-lg border p-3" />

              <textarea placeholder="Manba" value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                className="min-h-24 rounded-lg border p-3" />

              <div className="flex gap-3 sm:col-span-2">
                <button disabled={saving} type="submit"
                  className="rounded-lg bg-teal-700 px-6 py-3 text-white disabled:opacity-50">
                  {saving ? "Saqlanmoqda..." : "Saqlash"}
                </button>
                <button type="button" onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                }} className="rounded-lg border px-6 py-3">
                  Bekor qilish
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="So‘z, izoh yoki misol bo‘yicha qidirish..."
              className="rounded-lg border p-3" />

            <select value={language} onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border p-3">
              <option>Barchasi</option>
              <option>O‘zbek</option>
              <option>Qoraqalpoq</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border p-3">
              <option>Barchasi</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  {["Birlik", "Til", "Ilmiy izoh", "Mavzu", "Daraja", "Uslub", "Misol", "Manba", "Amallar"].map((heading) => (
                    <th key={heading} className="px-4 py-4">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={9} className="py-12 text-center">Lug‘at yuklanmoqda...</td></tr>
                ) : filteredWords.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-slate-50">
                    <td className="px-4 py-4 font-bold">{item.word}</td>
                    <td className="px-4 py-4">{item.language}</td>
                    <td className="max-w-sm px-4 py-4 leading-6">{item.definition}</td>
                    <td className="px-4 py-4">{item.category}</td>
                    <td className="px-4 py-4">{item.severity}</td>
                    <td className="px-4 py-4">{item.style}</td>
                    <td className="px-4 py-4">{item.example || "—"}</td>
                    <td className="px-4 py-4">{item.source || "—"}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => editWord(item)}
                          className="rounded bg-blue-50 px-3 py-2 text-blue-700">Tahrir</button>
                        <button onClick={() => deleteWord(item.id)}
                          className="rounded bg-red-50 px-3 py-2 text-red-700">O‘chirish</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!loading && filteredWords.length === 0 && (
              <p className="py-12 text-center text-slate-500">
                Hech qanday birlik topilmadi.
              </p>
            )}
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Jami topilgan birliklar: {filteredWords.length}
          </p>
        </section>

        <footer className="py-10 text-center text-sm text-slate-500">
          O‘zbek va qoraqalpoq tillari elektron lingvistik lug‘ati
          <br />© 2026
        </footer>
      </main>
    </div>
  );
}