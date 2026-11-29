import type { SiteLang } from "../components/LanguageSwitcher";

export const UI_TEXT: Record<
  SiteLang,
  {
    siteTitle: string;
    subtitle: string;
    topBannerLangs: string;
    badge: string;
    heading: string;
    description: string;
    totalUnits: string;
    uzbekLang: string;
    karakalpakLang: string;
    dictionaryTitle: string;
    dictionarySubtitle: string;
    addUnit: string;
    formAddTitle: string;
    formEditTitle: string;
    wordPlaceholder: string;
    definitionPlaceholder: string;
    examplePlaceholder: string;
    sourcePlaceholder: string;
    saveButton: string;
    savingButton: string;
    cancelButton: string;
    searchPlaceholder: string;
    allOption: string;
    loadingText: string;
    emptyText: string;
    foundCountLabel: string;
    editButton: string;
    deleteButton: string;
    deleteConfirm: string;
    loadErrorPrefix: string;
    saveErrorPrefix: string;
    deleteErrorPrefix: string;
    footerLine1: string;
    footerCopyright: string;
    tableHeaders: [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ];
  }
> = {
  uz: {
    siteTitle: "LINGVO",
    subtitle: "Elektron lingvistik lug‘at",
    topBannerLangs: "O‘zbek va qoraqalpoq tillari",
    badge: "ILMIY-LINGVISTIK LOYIHA",
    heading: "Haqoratli birliklar bazasi",
    description:
      "O‘zbek va qoraqalpoq tillaridagi haqoratli birliklarning ilmiy izohi, semantik xususiyatlari va mavzuviy tasnifi.",
    totalUnits: "Jami birliklar",
    uzbekLang: "O‘zbek tili",
    karakalpakLang: "Qoraqalpoq tili",
    dictionaryTitle: "Elektron lug‘at",
    dictionarySubtitle: "Lug‘aviy birliklarni qidirish va tasniflash",
    addUnit: "+ Yangi birlik",
    formAddTitle: "Yangi birlik kiritish",
    formEditTitle: "Birlikni tahrirlash",
    wordPlaceholder: "Lug‘aviy birlik",
    definitionPlaceholder: "Ilmiy izoh",
    examplePlaceholder: "Misol",
    sourcePlaceholder: "Manba",
    saveButton: "Saqlash",
    savingButton: "Saqlanmoqda...",
    cancelButton: "Bekor qilish",
    searchPlaceholder: "So‘z, izoh yoki misol bo‘yicha qidirish...",
    allOption: "Barchasi",
    loadingText: "Lug‘at yuklanmoqda...",
    emptyText: "Hech qanday birlik topilmadi.",
    foundCountLabel: "Jami topilgan birliklar",
    editButton: "Tahrir",
    deleteButton: "O‘chirish",
    deleteConfirm: "Ushbu birlikni o‘chirmoqchimisiz?",
    loadErrorPrefix: "Yuklashda xatolik: ",
    saveErrorPrefix: "Saqlashda xatolik: ",
    deleteErrorPrefix: "O‘chirishda xatolik: ",
    footerLine1: "O‘zbek va qoraqalpoq tillari elektron lingvistik lug‘ati",
    footerCopyright: "© 2026",
    tableHeaders: [
      "Birlik",
      "Til",
      "Ilmiy izoh",
      "Mavzu",
      "Daraja",
      "Uslub",
      "Misol",
      "Manba",
      "Amallar",
    ],
  },
  kaa: {
    siteTitle: "LINGVO",
    subtitle: "Elektron lingvistikalıq sózlik",
    topBannerLangs: "Ózbek hám qaraqalpaq tilleri",
    badge: "ILIMIY-LINGVISTIKALIQ JOYBAR",
    heading: "Haqaratlıq birlikler bazası",
    description:
      "Ózbek hám qaraqalpaq tillerindegi haqaratlıq birliklerdiń ilimiy túsinigi, semantikalıq ózgeshelikleri hám temalıq klassifikaciyası.",
    totalUnits: "Jámi birlikler",
    uzbekLang: "Ózbek tili",
    karakalpakLang: "Qaraqalpaq tili",
    dictionaryTitle: "Elektron sózlik",
    dictionarySubtitle: "Lekikalıq birliklerdi izlew hám klassifikaciyalaw",
    addUnit: "+ Jańa birlik",
    formAddTitle: "Jańa birlik kirgiziw",
    formEditTitle: "Birlikti redaktorlaw",
    wordPlaceholder: "Lekikalıq birlik",
    definitionPlaceholder: "Ilimiy túsindirme",
    examplePlaceholder: "Mısal",
    sourcePlaceholder: "Derek",
    saveButton: "Saqlaw",
    savingButton: "Saqlanbaqta...",
    cancelButton: "Biykar etiw",
    searchPlaceholder: "Sóz, túsindirme yamasa mısal boyınsha izlew...",
    allOption: "Hámmesi",
    loadingText: "Sózlik júklenbekte...",
    emptyText: "Hesh qanday birlik tabılmadı.",
    foundCountLabel: "Jámi tabılǵan birlikler",
    editButton: "Ózgertiw",
    deleteButton: "Óshiriw",
    deleteConfirm: "Bul birlikti óshirmekshisiz be?",
    loadErrorPrefix: "Júklewde qátelik: ",
    saveErrorPrefix: "Saqlawda qátelik: ",
    deleteErrorPrefix: "Óshiriwde qátelik: ",
    footerLine1: "Ózbek hám qaraqalpaq tilleri elektron lingvistikalıq sózligi",
    footerCopyright: "© 2026",
    tableHeaders: [
      "Birlik",
      "Til",
      "Ilimiy túsindirme",
      "Tema",
      "Dáreje",
      "Uslıp",
      "Mısal",
      "Derek",
      "Ámeller",
    ],
  },
  en: {
    siteTitle: "LINGVO",
    subtitle: "Electronic Linguistic Lexicon",
    topBannerLangs: "Uzbek and Karakalpak languages",
    badge: "RESEARCH & LINGUISTIC PROJECT",
    heading: "Offensive Lexical Units Database",
    description:
      "Scholarly commentary, semantic features, and thematic classification of offensive units in Uzbek and Karakalpak.",
    totalUnits: "Total Units",
    uzbekLang: "Uzbek Language",
    karakalpakLang: "Karakalpak Language",
    dictionaryTitle: "Electronic Lexicon",
    dictionarySubtitle: "Search and classify lexical units",
    addUnit: "+ New Unit",
    formAddTitle: "Add New Unit",
    formEditTitle: "Edit Unit",
    wordPlaceholder: "Lexical unit",
    definitionPlaceholder: "Scholarly definition",
    examplePlaceholder: "Example",
    sourcePlaceholder: "Source",
    saveButton: "Save",
    savingButton: "Saving...",
    cancelButton: "Cancel",
    searchPlaceholder: "Search by word, definition, or example...",
    allOption: "All",
    loadingText: "Loading lexicon...",
    emptyText: "No units found.",
    foundCountLabel: "Total matching units",
    editButton: "Edit",
    deleteButton: "Delete",
    deleteConfirm: "Do you want to delete this unit?",
    loadErrorPrefix: "Loading error: ",
    saveErrorPrefix: "Saving error: ",
    deleteErrorPrefix: "Delete error: ",
    footerLine1: "Electronic linguistic lexicon of Uzbek and Karakalpak",
    footerCopyright: "© 2026",
    tableHeaders: [
      "Unit",
      "Language",
      "Definition",
      "Topic",
      "Severity",
      "Style",
      "Example",
      "Source",
      "Actions",
    ],
  },
  ru: {
    siteTitle: "LINGVO",
    subtitle: "Электронный лингвистический словарь",
    topBannerLangs: "Узбекский и каракалпакский языки",
    badge: "НАУЧНО-ЛИНГВИСТИЧЕСКИЙ ПРОЕКТ",
    heading: "База оскорбительных единиц",
    description:
      "Научное толкование, семантические характеристики и тематическая классификация оскорбительных единиц в узбекском и каракалпакском языках.",
    totalUnits: "Всего единиц",
    uzbekLang: "Узбекский язык",
    karakalpakLang: "Каракалпакский язык",
    dictionaryTitle: "Электронный словарь",
    dictionarySubtitle: "Поиск и классификация лексических единиц",
    addUnit: "+ Новая единица",
    formAddTitle: "Добавить новую единицу",
    formEditTitle: "Редактировать единицу",
    wordPlaceholder: "Лексическая единица",
    definitionPlaceholder: "Научное толкование",
    examplePlaceholder: "Пример",
    sourcePlaceholder: "Источник",
    saveButton: "Сохранить",
    savingButton: "Сохранение...",
    cancelButton: "Отмена",
    searchPlaceholder: "Поиск по слову, толкованию или примеру...",
    allOption: "Все",
    loadingText: "Загрузка словаря...",
    emptyText: "Единицы не найдены.",
    foundCountLabel: "Всего найденных единиц",
    editButton: "Изменить",
    deleteButton: "Удалить",
    deleteConfirm: "Удалить эту единицу?",
    loadErrorPrefix: "Ошибка загрузки: ",
    saveErrorPrefix: "Ошибка сохранения: ",
    deleteErrorPrefix: "Ошибка удаления: ",
    footerLine1: "Электронный лингвистический словарь узбекского и каракалпакского языков",
    footerCopyright: "© 2026",
    tableHeaders: [
      "Единица",
      "Язык",
      "Толкование",
      "Тема",
      "Степень",
      "Стиль",
      "Пример",
      "Источник",
      "Действия",
    ],
  },
};