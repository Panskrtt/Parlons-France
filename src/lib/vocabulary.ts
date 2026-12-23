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
  exampleFr: string;
  exampleEn: string;
};

type CompactEntry = [string, string, string];

function createExample(fr: string, definition: string, category: DrillCategory) {
  const englishDefinition = definition
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[.;]+$/, "");

  if (category === "Verbs" || /^to\s/i.test(definition)) {
    const infinitive = fr.startsWith("se ")
      ? `me ${fr.slice(3)}`
      : fr.startsWith("s'")
        ? `m'${fr.slice(2)}`
        : fr;
    return {
      exampleFr: `Je veux ${infinitive}.`,
      exampleEn: `I want to ${definition.replace(/^to\s+/i, "").replace(/[.;]+$/, "")}.`,
    };
  }

  if (category === "Adjectives") {
    const feminine = /feminine/i.test(definition) || fr.endsWith("e");
    const subjectFr = feminine ? "Cette maison" : "Ce livre";
    const subjectEn = feminine ? "This house" : "This book";
    return {
      exampleFr: `${subjectFr} est ${fr}.`,
      exampleEn: `${subjectEn} is ${englishDefinition}.`,
    };
  }

  if (category === "Greetings") {
    return {
      exampleFr: `Je dis « ${fr} » dans une conversation.`,
      exampleEn: `I say “${fr}” in a conversation.`,
    };
  }

  if (category === "Numbers") {
    return {
      exampleFr: `J'écris « ${fr} » dans mon exercice.`,
      exampleEn: `I write “${fr}” in my exercise.`,
    };
  }

  if (category === "Time") {
    return {
      exampleFr: `J'utilise « ${fr} » pour parler du temps.`,
      exampleEn: `I use “${fr}” to talk about time.`,
    };
  }

  if (category === "Adverbs") {
    const isResponse = fr === "oui" || fr === "non";
    return {
      exampleFr: isResponse
        ? `Je réponds « ${fr} » à la question.`
        : `On peut employer « ${fr} » comme adverbe.`,
      exampleEn: isResponse
        ? `I answer “${fr}” to the question.`
        : `You can use “${fr}” as an adverb.`,
    };
  }

  return {
    exampleFr: `J'apprends le mot « ${fr} » dans une phrase.`,
    exampleEn: `I am learning the word “${fr}” in a sentence.`,
  };
}

export const vocabulary10000: DrillWord[] = (rawVocabulary as CompactEntry[]).map(
  ([fr, definition, rawCategory]) => {
    const category = rawCategory as DrillCategory;
    return {
      fr,
      id: definition,
      category,
      ...createExample(fr, definition, category),
    };
  },
);

// Kept as alias for any existing imports
export const vocabulary4000 = vocabulary10000;
