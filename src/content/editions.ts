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
  /** Weitere Bilder nach Kapiteln; die Bilder aus photos stehen dort nicht noch einmal */
  chapters?: { id: string; label: string; photos: Photo[] }[];
  /** Kurzer Film zum Abend */
  video?: { src: string; poster: string; caption?: string };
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

/** Kapitel der 8. Edition (Fotograf Weindel) – ohne die Bilder, die schon in den 96 Highlights stehen. */
const racingKapitel = [
  { id: "k03", label: "Ankunft am Ring", dir: "03", files: ["001", "006", "007", "010", "011", "014", "015", "018", "019", "020", "023", "026", "027", "028", "029", "030", "031", "032", "033"] },
  { id: "k04", label: "Begrüßung", dir: "04", files: ["034", "035", "036", "037", "038", "039", "041", "042", "044", "045", "046", "047", "048", "049", "050", "051", "053", "056", "057"] },
  { id: "k05", label: "Fahrerlager", dir: "05", files: ["058", "059", "061", "062", "063", "064", "065", "066", "067", "068", "070", "072", "074", "075", "076", "077", "079", "080", "081", "082", "083", "086", "087", "089"] },
  { id: "k06", label: "Strecke", dir: "06", files: ["091", "092", "093", "094", "096", "097", "099", "101", "102", "103", "104", "105", "109", "110", "111", "112", "113", "114", "115", "117", "119", "120", "122", "123", "124"] },
  { id: "k07", label: "Mitfahrt", dir: "07", files: ["128", "129", "130", "132", "134", "135", "136", "137", "139", "140", "141"] },
  { id: "k08", label: "Lounge", dir: "08", files: ["142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "153", "154", "155", "156", "157", "158", "160", "163", "164", "165", "166", "167", "168", "169", "170", "171", "174", "175", "176", "177", "178", "179", "180", "181", "182", "183", "184"] },
  { id: "k09", label: "Sektempfang", dir: "09", files: ["187", "189", "190", "192", "193", "196", "197", "198", "199", "200", "201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "213", "214", "215", "217", "218", "220", "221", "222", "223", "224", "225", "227", "228", "229", "230", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248"] },
  { id: "k10", label: "Dinner", dir: "10", files: ["249", "250", "253", "254", "255", "256", "257", "258", "259", "260", "261", "262", "263", "264", "265", "266", "267", "268", "269", "270", "272", "273", "274", "275", "276", "278", "279", "280", "281", "282", "283", "286", "288", "290", "291", "293", "294", "295", "296"] },
  { id: "k11", label: "Versteigerung", dir: "11", files: ["300", "301", "302", "307", "308", "309", "310", "311", "313", "314", "315", "316", "318", "321", "323", "324", "325", "326", "329", "332", "333", "335"] },
  { id: "k12", label: "Ausklang", dir: "12", files: ["336", "338", "339", "340", "341", "342", "343", "345", "346", "347", "349", "350", "351", "352", "353", "354", "355", "357"] },
].map((k) => ({
  id: k.id,
  label: k.label,
  photos: k.files.map((f, i) => ({
    src: `/images/archiv/2026-12/kapitel/${k.dir}/${f}.webp`,
    thumb: `/images/archiv/2026-12/kapitel/${k.dir}/${f}-klein.webp`,
    alt: `Frontline of Innovation am Hockenheimring, Dezember 2026, ${k.label}, Bild ${i + 1}`,
  })),
}));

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
    chapters: racingKapitel,
    video: { src: "/video/FOI-Racing-Teaser.mp4", poster: "/video/FOI-Racing-Teaser.jpg", caption: "Der Tag in 43 Sekunden – mit Ton." },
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
