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

type Example = { exampleFr: string; exampleEn: string };

const contextualExamples: Record<string, Example> = {
  capture: {
    exampleFr: "La police a réussi la capture du voleur.",
    exampleEn: "The police managed to capture the thief.",
  },
  attraper: {
    exampleFr: "Le chat essaie d'attraper la souris.",
    exampleEn: "The cat is trying to catch the mouse.",
  },
  capturer: {
    exampleFr: "Les soldats veulent capturer l'ennemi.",
    exampleEn: "The soldiers want to capture the enemy.",
  },
  capter: {
    exampleFr: "Cette antenne capte le signal.",
    exampleEn: "This antenna picks up the signal.",
  },
  conquérir: {
    exampleFr: "L'armée veut conquérir le territoire.",
    exampleEn: "The army wants to conquer the territory.",
  },
  avec: {
    exampleFr: "Je vais au marché avec mon frère.",
    exampleEn: "I'm going to the market with my brother.",
  },
  sans: {
    exampleFr: "Je bois mon café sans sucre.",
    exampleEn: "I drink my coffee without sugar.",
  },
  chez: {
    exampleFr: "Nous dînons chez nos amis ce soir.",
    exampleEn: "We're having dinner at our friends' place tonight.",
  },
  dans: {
    exampleFr: "Mes clés sont dans mon sac.",
    exampleEn: "My keys are in my bag.",
  },
  sur: {
    exampleFr: "Le livre est sur la table.",
    exampleEn: "The book is on the table.",
  },
  sous: {
    exampleFr: "Le chat dort sous la chaise.",
    exampleEn: "The cat is sleeping under the chair.",
  },
  entre: {
    exampleFr: "La boulangerie est entre la banque et le café.",
    exampleEn: "The bakery is between the bank and the café.",
  },
  depuis: {
    exampleFr: "J'habite ici depuis deux ans.",
    exampleEn: "I've lived here for two years.",
  },
  mais: {
    exampleFr: "Je veux sortir, mais il pleut.",
    exampleEn: "I want to go out, but it's raining.",
  },
  donc: {
    exampleFr: "Il pleut, donc nous restons à la maison.",
    exampleEn: "It's raining, so we're staying home.",
  },
  alors: {
    exampleFr: "Tu as fini ? Alors, on part !",
    exampleEn: "Are you done? Then let's go!",
  },
  pourquoi: {
    exampleFr: "Pourquoi apprends-tu le français ?",
    exampleEn: "Why are you learning French?",
  },
  qui: {
    exampleFr: "Qui parle dans la classe ?",
    exampleEn: "Who is speaking in the classroom?",
  },
  où: {
    exampleFr: "Où est la gare ?",
    exampleEn: "Where is the train station?",
  },
  quand: {
    exampleFr: "Quand part le prochain train ?",
    exampleEn: "When does the next train leave?",
  },
  comment: {
    exampleFr: "Comment tu t'appelles ?",
    exampleEn: "What is your name?",
  },
};

const singularNounsEndingInS = new Set(["temps", "corps", "prix", "fils", "choix", "tapis", "progrès", "pays", "avis", "cours"]);

function nounPhrase(fr: string) {
  if (/^(?:le|la|les|l'|un|une|des|du|de la|de l')\s*/i.test(fr)) return fr;
  if (fr.endsWith("s") && !singularNounsEndingInS.has(fr)) return `les ${fr}`;

  const masculineEnding = /(?:age|isme|ège|ème|eau|phone|scope)$/i.test(fr);
  const feminineEnding = /(?:tion|sion|té|ette|ance|ence|ure|ie|esse|ade|ude|euse|ière|ique|e)$/i.test(fr);
  return `${feminineEnding && !masculineEnding ? "une" : "un"} ${fr}`;
}

function withDe(phrase: string) {
  if (phrase.startsWith("un ")) return `d'${phrase}`;
  if (phrase.startsWith("une ")) return `d'${phrase}`;
  if (phrase.startsWith("du ") || phrase.startsWith("des ") || phrase.startsWith("de la ") || phrase.startsWith("de l'")) return phrase;
  if (phrase.startsWith("le ")) return `du ${phrase.slice(3)}`;
  if (phrase.startsWith("la ")) return `de la ${phrase.slice(3)}`;
  if (phrase.startsWith("les ")) return `des ${phrase.slice(4)}`;
  if (phrase.startsWith("l'")) return `de ${phrase}`;
  return `de ${phrase}`;
}

function nounExample(fr: string, definition: string, category: DrillCategory): Example {
  const phrase = nounPhrase(fr);
  const meaning = definition.toLowerCase();

  if (/\b(person|man|woman|friend|teacher|student|doctor|colleague|worker|parent|brother|sister)\b/.test(meaning)) {
    return {
      exampleFr: `J'ai rencontré ${phrase} au café.`,
      exampleEn: `I met ${definition} at the café.`,
    };
  }
  if (/\b(food|bread|meal|fruit|vegetable|meat|cheese|drink|coffee|tea)\b/.test(meaning) || category === "Food & drink") {
    return {
      exampleFr: `Je prépare ${phrase} pour le dîner.`,
      exampleEn: `I'm preparing ${definition} for dinner.`,
    };
  }
  if (/\b(place|city|village|building|station|street|road|country|museum|park|beach|river|mountain)\b/.test(meaning)) {
    return {
      exampleFr: `Nous visitons ${phrase} ce week-end.`,
      exampleEn: `We're visiting ${definition} this weekend.`,
    };
  }
  if (/\b(ticket|train|bus|car|plane|platform|suitcase|luggage|passport|destination)\b/.test(meaning) || category === "Travel") {
    return {
      exampleFr: `Je cherche ${phrase} avant le départ.`,
      exampleEn: `I'm looking for ${definition} before departure.`,
    };
  }
  if (/\b(book|notebook|pen|pencil|exam|answer|question|class|course|grade)\b/.test(meaning)) {
    return {
      exampleFr: `J'utilise ${phrase} pour réviser.`,
      exampleEn: `I use ${definition} to study.`,
    };
  }
  if (category === "Family") {
    return {
      exampleFr: `Je retrouve ${phrase} au dîner.`,
      exampleEn: `I meet ${definition} at dinner.`,
    };
  }
  if (category === "Home") {
    return {
      exampleFr: `Je nettoie ${phrase} le samedi matin.`,
      exampleEn: `I clean ${definition} on Saturday morning.`,
    };
  }
  return {
    exampleFr: `Cette histoire parle ${withDe(phrase)}.`,
    exampleEn: `This story is about ${definition}.`,
  };
}

function createExample(fr: string, definition: string, category: DrillCategory) {
  const englishDefinition = definition
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[.;]+$/, "");

  if (contextualExamples[fr]) return contextualExamples[fr];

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
        : `Elle répond ${fr} à la question.`,
      exampleEn: isResponse
        ? `I answer “${fr}” to the question.`
        : `She answers ${englishDefinition} to the question.`,
    };
  }

  if (category === "Nouns" || category === "Family" || category === "Food & drink" || category === "Travel" || category === "Home" || category === "School & work" || category === "Daily life") {
    return nounExample(fr, definition, category);
  }

  return {
    exampleFr: `J'utilise « ${fr} » dans une conversation.`,
    exampleEn: `I use “${fr}” in a conversation.`,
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
