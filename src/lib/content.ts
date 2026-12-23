import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type Lesson = {
  title: string;
  introduction?: string[];
  grammar: string[];
  vocabulary: { fr: string; id: string }[];
  quiz: { question: string; options: string[]; answer: number }[];
};

const englishTitles: Record<string, string> = {
  "accord-participe": "Past participle agreement",
  "alfabet-pelafalan": "The French alphabet and pronunciation",
  "angka-waktu": "Numbers and time",
  "arah-belanja": "Getting around town and shopping",
  "artikel-kata-benda": "Articles and nouns",
  "cause-consequence": "Cause, effect, and purpose",
  cod: "Direct object pronouns (COD)",
  coi: "Indirect object pronouns (COI)",
  "comparatifs-superlatifs": "Comparatives and superlatives",
  "conditionnel-present": "The present conditional",
  "connecteurs-du-discours": "Connecting ideas",
  "depuis-il-y-a": "Depuis, il y a, and dans",
  "di-kafe": "At a café",
  "discours-indirect": "Reported speech",
  "etre-avoir": "Être and avoir",
  "futur-proche": "The near future",
  "futur-simple": "The simple future",
  gerondif: "The gerund",
  "hari-bulan-musim": "Days, months, and seasons",
  "hypotheses-si": "Si clauses and hypotheses",
  imparfait: "The imparfait",
  imperatif: "Commands and invitations",
  "kalimat-percakapan": "Everyday conversation",
  "kata-kerja-er": "Present-tense -er verbs",
  "kata-keterangan-tempat": "Place and direction",
  "kata-sifat": "Adjectives",
  "kata-tanya": "Asking questions",
  keluarga: "Family",
  "makanan-belanja": "Food and shopping",
  "negasi-lanjutan": "More ways to form negatives",
  negasi: "Negation",
  "passe-compose-pengenalan": "An introduction to the passé composé",
  "passe-recent": "The recent past",
  "phrases-sujet-objet": "Building complex sentences",
  "prepositions-lieux": "Prepositions of place",
  "presentasi-diri": "Introducing yourself",
  "pronoms-double": "Double pronouns",
  "pronoms-relatifs": "Relative pronouns",
  "pronoms-y-en": "The pronouns y and en",
  "review-a1": "A1 review",
  "revision-finale-a1": "A1 final review",
  salutations: "Greetings",
  "subjonctif-pengenalan": "An introduction to the subjunctive",
  "transportasi-hotel": "Travel and hotels",
  "vocabulaire-essentiel": "Essential vocabulary",
  "voix-passive": "The passive voice",
};

const root = path.join(process.cwd(), "content");
const lessonOrder = [
  "alfabet-pelafalan",
  "artikel-kata-benda",
  "salutations",
  "etre-avoir",
  "presentasi-diri",
  "kata-kerja-er",
  "negasi",
  "angka-waktu",
  "keluarga",
  "di-kafe",
  "arah-belanja",
  "passe-compose-pengenalan",
  "kata-sifat",
  "kata-tanya",
  "kata-keterangan-tempat",
  "hari-bulan-musim",
  "makanan-belanja",
  "transportasi-hotel",
  "kalimat-percakapan",
  "review-a1",
  "vocabulaire-essentiel",
  "futur-proche",
  "cod",
  "coi",
  "passe-recent",
  "imperatif",
  "imparfait",
  "futur-simple",
  "conditionnel-present",
  "pronoms-relatifs",
  "pronoms-y-en",
  "comparatifs-superlatifs",
  "revision-finale-a1",
  "negasi-lanjutan",
  "pronoms-double",
  "phrases-sujet-objet",
  "hypotheses-si",
  "cause-consequence",
  "depuis-il-y-a",
  "subjonctif-pengenalan",
  "accord-participe",
  "voix-passive",
  "discours-indirect",
  "gerondif",
  "prepositions-lieux",
  "connecteurs-du-discours",
];

export async function listLessons() {
  const out: { level: string; slug: string; title: string }[] = [];
  for (const level of (await readdir(root)).sort()) {
    const files = (await readdir(path.join(root, level))).sort((a, b) => {
      const aSlug = a.replace(/\.json$/, "");
      const bSlug = b.replace(/\.json$/, "");
      return (lessonOrder.indexOf(aSlug) < 0 ? 999 : lessonOrder.indexOf(aSlug))
        - (lessonOrder.indexOf(bSlug) < 0 ? 999 : lessonOrder.indexOf(bSlug));
    });
    for (const file of files) {
      const slug = file.replace(/\.json$/, "");
      const data: Lesson = JSON.parse(await readFile(path.join(root, level, file), "utf8"));
      out.push({ level, slug, title: englishTitles[slug] ?? data.title });
    }
  }
  return out;
}

export async function getLesson(level: string, slug: string): Promise<Lesson | null> {
  const found = (await listLessons()).some((l) => l.level === level && l.slug === slug);
  if (!found) return null;
  const data: Lesson = JSON.parse(await readFile(path.join(root, level, `${slug}.json`), "utf8"));
  data.title = englishTitles[slug] ?? data.title;
  if (!data.introduction) {
    data.introduction = [
      `${data.title} is an important building block for expressing yourself clearly in French. This lesson helps you understand when a pattern is used, why the words are arranged that way, and how it changes in context.`,
      `Read the key rules first. Then look at each example and identify the subject, verb, object, and any words that show time or place.`,
      `Make the pattern stick by saying each example three times: slowly to understand the structure, at a natural pace to practise the rhythm, and once more without looking at the English meaning.`,
      `A common mistake is learning a rule without practising it in a sentence. Start with a simple structure such as Je + verb + noun, then add a negative, place, time, or object pronoun.`,
      `After reviewing the explanation and vocabulary, cover the English meanings and translate five words into French. Finish with the quiz to check your understanding, not just your score.`,
    ];
  }
  return data;
}

export async function listVocabulary() {
  const lessons = await listLessons();
  const vocabulary: (Lesson["vocabulary"][number] & { level: string; lesson: string; lessonTitle: string })[] = [];

  for (const lesson of lessons) {
    const data = await getLesson(lesson.level, lesson.slug);
    if (!data) continue;
    for (const word of data.vocabulary) {
      vocabulary.push({
        ...word,
        level: lesson.level,
        lesson: lesson.slug,
        lessonTitle: lesson.title,
      });
    }
  }

  const unique = new Map<string, (typeof vocabulary)[number]>();
  for (const word of vocabulary) {
    const key = word.fr.trim().toLocaleLowerCase();
    if (!unique.has(key)) unique.set(key, word);
  }
  return [...unique.values()].sort((a, b) => a.fr.localeCompare(b.fr, "fr"));
}
