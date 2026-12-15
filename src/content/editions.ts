/**
 * Alle bisherigen Abende. Reihenfolge = Reihenfolge der Editionen.
 * Daten nur dort, wo sie belegt sind – fehlende Daten bewusst leer lassen statt raten.
 */

import type { Partner } from "./partners";

export type Photo = { src: string; thumb: string; alt: string };

export type Edition = {
  slug: string;
  number: number;
  venue: string;
  city: string;
  /** Anzeige wie „Mai 2026“ – nur wenn belegt */
  period?: string;
  /** ISO-Datum für strukturierte Daten – nur wenn belegt */
  date?: string;
  cover: string;
  /** Kurzer Rückblick, eigener Absatz pro Eintrag */
  summary?: string[];
  program?: { time?: string; title: string; detail?: string }[];
  photos?: Photo[];
  photoCredit?: string;
  /** Partner dieses Abends, erste Stufe wird hervorgehoben */
  partners?: { tier: string; partners: Partner[] }[];
  /** Auswahl für die Startseite, wenn die Edition sehr viele Bilder hat */
  highlights?: Photo[];
};

function photos(folder: string, count: number, alt: string): Photo[] {
  return Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return {
      src: `/images/archiv/${folder}/${n}.webp`,
      thumb: `/images/archiv/${folder}/${n}-klein.webp`,
      alt: `${alt}, Bild ${i + 1}`,
    };
  });
}

const racing = photos("2026-12", 96, "Frontline of Innovation am Hockenheimring, Dezember 2026");

export const editions: Edition[] = [
  {
    slug: "oben-restaurant",
    number: 1,
    venue: "OBEN Restaurant",
    city: "Mannheim",
    cover: "/images/editions/1_oben-restaurant.webp",
  },
  {
    slug: "opus-v",
    number: 2,
    venue: "OPUS V",
    city: "Mannheim",
    cover: "/images/editions/2_opus-v.webp",
  },
  {
    slug: "koros",
    number: 3,
    venue: "KOROS",
    city: "Mannheim",
    cover: "/images/editions/3_koros.webp",
  },
  {
    slug: "sap-arena",
    number: 4,
    venue: "SAP Arena",
    city: "Mannheim",
    cover: "/images/editions/4_sap-arena.webp",
  },
  {
    slug: "christuskirche-2025",
    number: 5,
    venue: "Christuskirche",
    city: "Mannheim",
    period: "Mai 2025",
    cover: "/images/editions/5_christuskirche.webp",
    summary: [
      "Die fünfte Edition fand in der Christuskirche statt, einem der markantesten Bauten der Stadt.",
    ],
    photos: photos("2025-05", 16, "Frontline of Innovation in der Christuskirche Mannheim"),
  },
  {
    slug: "fernmeldeturm-2025",
    number: 6,
    venue: "Fernmeldeturm",
    city: "Mannheim",
    period: "November 2025",
    date: "2025-11-20",
    cover: "/images/editions/6_fernmeldeturm.webp",
    summary: [
      "Die sechste Edition führte auf den Fernmeldeturm: Bühne, Podium und Dinner hoch über der Stadt.",
    ],
    photos: photos("2025-11", 16, "Frontline of Innovation auf dem Fernmeldeturm Mannheim"),
  },
  {
    slug: "alte-schildkroetfabrik-2026",
    number: 7,
    venue: "Alte Schildkrötfabrik",
    city: "Mannheim",
    period: "Mai 2026",
    date: "2026-05-20",
    cover: "/images/editions/7_alte-schildkroetfabrik.webp",
    summary: [
      "Die siebte Edition fand am 20. Mai 2026 in der Alten Schildkrötfabrik statt, unter der Schirmherrschaft von Oberbürgermeister Christian Specht.",
      "Finanzminister Dr. Danyal Bayaz sprach zu den Gästen, Oliver Bierhoff stand im Gespräch mit den Gastgebern Rede und Antwort. Auf dem Podium diskutierten Melanie Fichtner (TSG 1899 Hoffenheim), Holger Siegmund-Schultze (Karlsruher SC) und Denni Strich (SV Waldhof Mannheim).",
    ],
    program: [
      { time: "17:30", title: "Empfang" },
      { time: "18:00", title: "Begrüßung", detail: "Matthias Storch und Süleyman Acar" },
      { time: "18:15", title: "Grußwort", detail: "Oberbürgermeister Christian Specht, Schirmherr" },
      { time: "18:30", title: "Grußwort", detail: "Dr. Danyal Bayaz, Finanzminister des Landes Baden-Württemberg" },
      { time: "18:45", title: "Im Gespräch", detail: "Oliver Bierhoff" },
      { time: "19:30", title: "Podium", detail: "Melanie Fichtner, Holger Siegmund-Schultze, Denni Strich" },
      { time: "20:00", title: "Dinner" },
    ],
    photos: photos("2026-05", 20, "Frontline of Innovation in der Alten Schildkrötfabrik Mannheim"),
  },
  {
    slug: "racing-edition-2026",
    number: 8,
    venue: "Hockenheimring",
    city: "Hockenheim",
    period: "Dezember 2026",
    date: "2026-12-14",
    cover: "/images/archiv/2026-12/61.webp",
    summary: [
      "Am 14. Dezember 2026 führte die achte Edition an den Hockenheimring: über 100 Gäste, gemeinsam mit der School of Racing.",
      "Am Nachmittag gehörte die Strecke den Gästen – selbst am Steuer in den Gruppen Rookie, Performance und Race oder als Beifahrer bei Drift-Fahrten mit Profis. Am Abend kamen alle im Restaurant des MotorWorld Inn am Ring zum Dinner zusammen.",
      "Höhepunkt des Abends war die Charity-Auktion mit Auktionator Maik Käbisch: Rund 19.000 Euro kamen für den guten Zweck zusammen.",
    ],
    program: [
      { time: "13:15", title: "Ankunft und Check-in" },
      { time: "13:45", title: "Drivers Briefing" },
      { time: "14:30", title: "Auf der Strecke", detail: "Gruppen Rookie, Performance und Race, Drift-Fahrten mit Profis" },
      { time: "17:00", title: "Empfang im MotorWorld Inn" },
      { time: "18:00", title: "Dinner und Charity-Auktion", detail: "Mit Auktionator Maik Käbisch" },
    ],
    partners: [
      { tier: "Hauptpartner", partners: [{ name: "KOS Klima", logo: "/images/partner/racing/kos-klima.png", url: "https://kosklima.de/", w: 800, h: 136 }] },
      {
        tier: "Partner",
        partners: [
          { name: "School of Racing", logo: "/images/partner/racing/school-of-racing.png", url: "https://www.school-of-racing.de/", w: 513, h: 420 },
          { name: "UNZER", logo: "/images/partner/racing/unzer.png", url: "https://www.unzer.com/de/", w: 800, h: 182 },
          { name: "billiger.de", logo: "/images/partner/racing/billiger.png", url: "https://www.billiger.de/", w: 800, h: 263 },
          { name: "ox8 Corporate Finance", logo: "/images/partner/racing/ox8.png", url: "https://ox8-cf.com/", w: 800, h: 507 },
          { name: "COVADO", logo: "/images/partner/racing/covado.png", url: "https://covado.de/", w: 647, h: 180 },
          { name: "ROHDE BAIER", logo: "/images/partner/racing/rohde-baier.png", url: "https://rohdebaier.de/", w: 839, h: 90 },
          { name: "MotorWorld Inn Hockenheimring", logo: "/images/partner/racing/motorworld-inn.png", url: "https://hockenheimring.motorworld-inn.de/", w: 558, h: 420 },
          { name: "e4Qualification", logo: "/images/partner/racing/e4qualification.png", url: "https://e4qualification.com/", w: 519, h: 111 },
          { name: "Hockenheimring", logo: "/images/partner/racing/hockenheimring.png", url: "https://www.hockenheimring.de/", w: 661, h: 119 },
          { name: "marktform", logo: "/images/partner/racing/marktform.png", url: "https://marktform.com/", w: 644, h: 116 },
        ],
      },
    ],
    photos: racing,
    highlights: [1, 8, 9, 16, 20, 24, 28, 29, 33, 36, 40, 43, 48, 50, 61, 66, 68, 71, 74, 76, 79, 85, 88, 92].map((n) => racing[n - 1]),
  },
];

/** Formate außerhalb der Dinner-Reihe, die im Archiv stehen. */
export const specials = [
  {
    slug: "unzer-open-2026",
    title: "Unzer Open 2026",
    venue: "Golf Club St. Leon-Rot",
    period: "Juni 2026",
    date: "2026-06-10",
    cover: "/images/archiv/unzer-open-golfplatz.webp",
  },
];

export const latestEdition = editions[editions.length - 1];

export function editionBySlug(slug: string) {
  return editions.find((e) => e.slug === slug);
}
