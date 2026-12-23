import rawVocabulary from "@/lib/vocabulary-10k.json";

export type DrillCategory =
  | "Greetings"
  | "Numbers"
  | "Family"
  | "Food & drink"
  | "Travel"
  | "Home"
  | "Nouns"
  | "Verbs"
  | "Adjectives"
  | "Adverbs"
  | "Time"
  | "School & work"
  | "Everyday words"
  | "Daily life";

export type DrillWord = {
  fr: string;
  id: string;
  category: DrillCategory;
};

type CompactEntry = [string, string, string];

export const vocabulary10000: DrillWord[] = (rawVocabulary as CompactEntry[]).map(
  ([fr, en, category]) => ({
    fr,
    id: en,
    category: category as DrillCategory,
  }),
);

// Kept as alias for any existing imports
export const vocabulary4000 = vocabulary10000;
