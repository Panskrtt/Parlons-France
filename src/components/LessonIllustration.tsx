import type { ReactNode } from "react";

type Props = { slug: string; title: string };

const icons: Record<string, ReactNode> = {
  "alfabet-pelafalan": <><circle cx="32" cy="32" r="20"/><path d="M24 41V23l8 12 8-12v18"/></>,
  "artikel-kata-benda": <><path d="M16 15h32v34H16zM22 23h20M22 31h20M22 39h12"/></>,
  "salutations": <><circle cx="32" cy="32" r="19"/><path d="M22 29c2-5 6-7 10-7s8 2 10 7M24 36c5 5 11 5 16 0"/></>,
  "etre-avoir": <><circle cx="32" cy="32" r="20"/><path d="M32 20v24M20 32h24"/></>,
  "presentasi-diri": <><circle cx="32" cy="23" r="8"/><path d="M18 50c1-10 7-15 14-15s13 5 14 15"/></>,
  "kata-kerja-er": <><path d="M12 46V18l20-8 20 8v28M20 46V29l12-5 12 5v17"/></>,
  "negasi": <><circle cx="32" cy="32" r="20"/><path d="M20 44 44 20"/></>,
  "angka-waktu": <><circle cx="32" cy="32" r="20"/><path d="M32 20v13l9 5"/></>,
  "keluarga": <><circle cx="23" cy="25" r="7"/><circle cx="41" cy="25" r="7"/><path d="M13 50c1-9 5-14 10-14 4 0 8 3 9 9 2-6 6-9 10-9 5 0 9 5 10 14"/></>,
  "di-kafe": <><path d="M15 24h30v10c0 9-6 15-15 15S15 43 15 34z"/><path d="M45 27h4c7 0 7 11 0 11h-5M22 18c0-4 4-4 4-8M32 18c0-4 4-4 4-8"/></>,
  "arah-belanja": <><path d="M14 48V19l18-8 18 8v29M20 48V27h24v21M27 48V36h10v12"/></>,
  "passe-compose-pengenalan": <><circle cx="32" cy="32" r="20"/><path d="M32 20v12l9 7"/><path d="M48 14l4 4-4 4"/></>,
  "kata-sifat": <><path d="M13 44 32 13l19 31z"/><circle cx="32" cy="38" r="6"/></>,
  "kata-tanya": <><circle cx="32" cy="32" r="20"/><path d="M25 26c1-5 4-8 9-8 5 0 9 3 9 8 0 7-11 7-11 13M32 46v2"/></>,
  "kata-keterangan-tempat": <><path d="M11 49V29l21-14 21 14v20M20 49V34h24v15M32 34v15"/></>,
  "hari-bulan-musim": <><rect x="13" y="17" width="38" height="34" rx="3"/><path d="M13 27h38M21 12v10M43 12v10M21 35h8M37 35h6M21 43h8M37 43h6"/></>,
  "makanan-belanja": <><path d="M10 25h44l-5 25H15zM19 25c0-9 5-14 13-14s13 5 13 14M22 36h20"/></>,
  "transportasi-hotel": <><path d="M14 22h36v24H14zM20 22l4-8h16l4 8M20 34h24M22 46v6M42 46v6"/><circle cx="22" cy="40" r="2"/><circle cx="42" cy="40" r="2"/></>,
  "kalimat-percakapan": <><path d="M10 15h44v29H31l-10 8v-8h-11z"/><path d="M18 26h28M18 34h20"/></>,
  "review-a1": <><circle cx="32" cy="32" r="20"/><path d="M20 33l8 8 16-18"/></>,
  "vocabulaire-essentiel": <><path d="M12 16h18c5 0 8 3 8 8v28H20c-5 0-8-3-8-8zM52 16H34c-5 0-8 3-8 8v28h18c5 0 8-3 8-8z"/></>,
  "futur-proche": <><circle cx="32" cy="32" r="20"/><path d="M32 19v14l9 5M43 14l7 7-7 7"/></>,
  "cod": <><path d="M12 16h40v32H12zM19 24h26M19 32h18M19 40h12"/></>,
  "coi": <><path d="M12 16h40v32H12zM20 24h9M35 24h9M20 32h9M35 32h9M20 40h9M35 40h9"/></>,
  "passe-recent": <><circle cx="32" cy="32" r="20"/><path d="M32 20v12l8 5M15 25l-5-5M49 25l5-5"/></>,
  "imperatif": <><path d="M32 10l5 16 17 1-13 11 4 16-13-8-13 8 4-16-13-11 17-1z"/></>,
  "imparfait": <><path d="M13 47c7-18 14-27 21-27 8 0 11 8 17 27M18 20l14-8 14 8"/></>,
  "futur-simple": <><circle cx="32" cy="32" r="20"/><path d="M20 34c8-12 16-12 24 0M32 20v28"/></>,
  "conditionnel-present": <><path d="M12 46c8-20 15-29 22-29 7 0 12 8 18 29M20 20l12-8 12 8"/></>,
  "pronoms-relatifs": <><circle cx="22" cy="32" r="10"/><circle cx="42" cy="32" r="10"/><path d="M32 32h0"/></>,
  "pronoms-y-en": <><circle cx="20" cy="32" r="9"/><circle cx="44" cy="32" r="9"/><path d="M29 32h6"/></>,
  "comparatifs-superlatifs": <><path d="M12 48h40M17 48V38h8v10M28 48V29h8v19M39 48V17h8v31"/></>,
  "negasi-lanjutan": <><circle cx="32" cy="32" r="20"/><path d="M19 32h26M32 19v26"/></>,
  "pronoms-double": <><circle cx="20" cy="32" r="8"/><circle cx="44" cy="32" r="8"/><path d="M28 32h8M34 27l6 5-6 5"/></>,
  "phrases-sujet-objet": <><path d="M12 18h40v28H12zM19 26h10M35 26h10M19 38h26"/></>,
  "hypotheses-si": <><path d="M12 46c8-22 17-31 26-31 6 0 10 4 14 11M32 15l6 2-1 6"/></>,
  "cause-consequence": <><path d="M12 32h40M12 32l10-9M12 32l10 9M42 23l10 9-10 9"/></>,
  "depuis-il-y-a": <><circle cx="32" cy="32" r="20"/><path d="M32 20v12l10 6M16 32H8M48 32h8"/></>,
  "subjonctif-pengenalan": <><path d="M12 18h40v28H12zM20 26h24M20 34h16M20 42h10"/></>,
  "accord-participe": <><path d="M12 20h40M12 32h40M12 44h40M22 16v32M42 16v32"/></>,
  "voix-passive": <><circle cx="24" cy="32" r="11"/><circle cx="44" cy="32" r="7"/><path d="M35 32h2"/></>,
  "discours-indirect": <><path d="M10 16h44v28H31l-9 8v-8H10zM18 24h28M18 32h18"/></>,
  "gerondif": <><circle cx="32" cy="32" r="20"/><path d="M20 42c12-20 24-20 24 0M32 12v40"/></>,
  "prepositions-lieux": <><path d="M11 49V29l21-14 21 14v20M20 49V34h24v15M32 34v15"/></>,
  "connecteurs-du-discours": <><path d="M12 18h40v8H12zM12 28h28v8H12zM12 38h40v8H12z"/></>,
  "revision-finale-a1": <><circle cx="32" cy="32" r="20"/><path d="M21 33l8 8 15-18"/><path d="M23 14h18"/></>,
};

export default function LessonIllustration({ slug, title }: Props) {
  const key =
    icons[slug] ? slug :
    title.toLowerCase().includes("temps") ? "hari-bulan-musim" :
    title.toLowerCase().includes("question") ? "kata-tanya" :
    title.toLowerCase().includes("position") ? "kata-keterangan-tempat" :
    title.toLowerCase().includes("courses") ? "makanan-belanja" :
    title.toLowerCase().includes("voyager") ? "transportasi-hotel" :
    title.toLowerCase().includes("parler") ? "kalimat-percakapan" :
    "review-a1";
  return <svg viewBox="0 0 64 64" aria-hidden="true">{icons[key]}</svg>;
}
