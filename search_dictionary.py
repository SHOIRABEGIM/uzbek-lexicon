import os
from supabase import create_client, Client

# Agar muhit o'zgaruvchilari (env) sozlanmagan bo'lsa, kalitlarni shu yerga yozishingiz mumkin
SUPABASE_URL = os.environ.get("SUPABASE_URL", "https://hmolxjptvwexnmxcevsc.supabase.co")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "sb_publishable_diuXqvk6Gt2HNHhX_AVQPg_SohiHEbO")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

SUFFIXES = [
    "larning", "larni", "larga", "larda", "lardan",
    "ning", "dagi", "dagı", "dan", "tan",
    "lar", "ler", "ni", "ga", "ka", "da", "ta",
    "im", "ing", "miz", "ngiz", "san", "man"
]


def get_search_stem(query: str) -> str:
    word = query.strip().lower()
    if len(word) <= 4:
        return word

    for suffix in SUFFIXES:
        if word.endswith(suffix) and len(word) - len(suffix) >= 3:
            return word[: -len(suffix)]

    if len(word) > 5:
        return word[:-2]

    return word


def search_dictionary(query: str):
    stem = get_search_stem(query)
    pattern = f"%{stem}%"

    response = (
        supabase.table("dictionary_entries")
        .select("*")
        .or_(
            f"word.ilike.{pattern},"
            f"definition.ilike.{pattern},"
            f"example.ilike.{pattern}"
        )
        .execute()
    )
    return response.data


if __name__ == "__main__":
    soz = input("Izlanadigan so'zni kiriting: ")
    natijalar = search_dictionary(soz)

    if not natijalar:
        print("Hech narsa topilmadi.")
    else:
        for qator in natijalar:
            print(
                f"[{qator.get('id')}] {qator.get('word')} | "
                f"Izoh: {qator.get('definition')} | "
                f"Misol: {qator.get('example')}"
            )