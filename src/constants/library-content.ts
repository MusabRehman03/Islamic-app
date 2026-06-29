export type LibraryCategory =
  | "Hadith"
  | "Fiqh & Spirituality"
  | "Tafsir"
  | "Fiqh"
  | "Khutbah";

export type LibraryItem = {
  id: string;
  arabicTitle: string;
  title: string;
  description: string;
  category: LibraryCategory;
  meta: string;
};

export const BOOKS: LibraryItem[] = [
  {
    id: "bukhari",
    arabicTitle: "صحيح البخاري",
    title: "Sahih Al-Bukhari",
    description: "The most authentic collection of Hadith",
    category: "Hadith",
    meta: "9 vols",
  },
  {
    id: "muslim",
    arabicTitle: "صحيح مسلم",
    title: "Sahih Muslim",
    description: "Second most authentic Hadith collection",
    category: "Hadith",
    meta: "7 vols",
  },
  {
    id: "riyadh",
    arabicTitle: "رياض الصالحين",
    title: "Riyadh As-Saliheen",
    description: "Collection of authentic Hadith on virtues",
    category: "Fiqh & Spirituality",
    meta: "1 vol",
  },
  {
    id: "ibn-kathir",
    arabicTitle: "تفسير ابن كثير",
    title: "Tafsir Ibn Kathir",
    description: "Comprehensive Quranic commentary",
    category: "Tafsir",
    meta: "10 vols",
  },
  {
    id: "bulugh",
    arabicTitle: "بلوغ المرام",
    title: "Bulugh Al-Maram",
    description: "Collection of Hadith on Islamic rulings",
    category: "Fiqh",
    meta: "1 vol",
  },
  {
    id: "adab",
    arabicTitle: "الأدب المفرد",
    title: "Al-Adab Al-Mufrad",
    description: "Manners and etiquette from Hadith",
    category: "Hadith",
    meta: "1 vol",
  },
];

export const KHUTBAT: LibraryItem[] = [
  {
    id: "patience",
    arabicTitle: "فضل الصبر",
    title: "The Virtue of Patience",
    description: "Friday sermon on steadfastness in trials",
    category: "Khutbah",
    meta: "Jun 14",
  },
  {
    id: "prayer",
    arabicTitle: "أهمية الصلاة",
    title: "The Importance of Prayer",
    description: "Reminder on guarding the five daily prayers",
    category: "Khutbah",
    meta: "Jun 7",
  },
  {
    id: "ramadan",
    arabicTitle: "شهر رمضان",
    title: "Blessings of Ramadan",
    description: "Preparing hearts for the sacred month",
    category: "Khutbah",
    meta: "May 31",
  },
  {
    id: "charity",
    arabicTitle: "فضل الصدقة",
    title: "The Merit of Charity",
    description: "Encouragement toward generosity and sadaqah",
    category: "Khutbah",
    meta: "May 24",
  },
  {
    id: "family",
    arabicTitle: "حقوق الأسرة",
    title: "Rights of the Family",
    description: "Islamic guidance on kinship and responsibility",
    category: "Khutbah",
    meta: "May 17",
  },
  {
    id: "taqwa",
    arabicTitle: "التقوى",
    title: "Living with Taqwa",
    description: "Cultivating God-consciousness in daily life",
    category: "Khutbah",
    meta: "May 10",
  },
];

export const CATEGORY_COLORS: Record<
  LibraryCategory,
  { bg: string; text: string }
> = {
  Hadith: { bg: "rgba(74, 222, 128, 0.14)", text: "#4ade80" },
  "Fiqh & Spirituality": { bg: "rgba(245, 158, 11, 0.14)", text: "#fbbf24" },
  Tafsir: { bg: "rgba(96, 165, 250, 0.14)", text: "#60a5fa" },
  Fiqh: { bg: "rgba(192, 132, 252, 0.14)", text: "#c084fc" },
  Khutbah: { bg: "rgba(212, 175, 55, 0.14)", text: "#d4af37" },
};
