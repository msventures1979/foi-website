import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { PageShell } from "@/components/site";
import { PageHero, SectionTitle } from "@/components/ui";
import { racingPhotos } from "@/content/editions";

export const metadata: Metadata = {
  title: "Racing Edition 2026",
  description: "Die FOI Racing Edition am Hockenheimring: Fahrzeit auf der Strecke, Dinner im MotorWorld Inn und eine Charity-Auktion mit rund 19.000 Euro Erlös.",
  alternates: { canonical: "/archiv/racing-edition-2026" },
};

const schedule = [
  { time: "13:15", text: "Ankunft und Check-in" },
  { time: "13:45", text: "Drivers Briefing" },
  { time: "14:30", text: "Start auf der Strecke" },
  { time: "16:30", text: "Ende der Fahrzeit" },
  { time: "17:00", text: "Empfang im MotorWorld Inn" },
  { time: "18:00", text: "Dinner und Charity-Auktion" },
];

export default function RacingEditionPage() {
  return (
    <PageShell>
      <PageHero
        image="/images/archiv/2026-12/15.webp"
        imageAlt="Abend der FOI Racing Edition im MotorWorld Inn am Hockenheimring"
        eyebrow={
          <>
            <Link href="/archiv" className="text-gold no-underline hover:text-gold-light">
              Archiv
            </Link>{" "}
            · 14. Dezember 2026 · Hockenheimring
          </>
        }
        title="Racing"
        outline="Edition 2026"
      />

      <section className="mx-auto grid max-w-[1100px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-24">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-dim">Rückblick</p>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted md:text-lg">
            <p>
              Zum Jahresabschluss ging es an den Hockenheimring: Gemeinsam mit der School of Racing hat Frontline of Innovation am 14. Dezember 2026
              über 100 Gäste zur Racing Edition eingeladen.
            </p>
            <p>
              Am Nachmittag gehörte die Strecke den Gästen – selbst am Steuer in den Gruppen Rookie, Performance und Race oder als Beifahrer bei
              Drift-Fahrten mit Profis. Am Abend kamen alle im Restaurant des MotorWorld Inn am Ring zum Dinner zusammen.
            </p>
            <p>
              Höhepunkt des Abends war die Charity-Auktion mit Auktionator Maik Käbisch: Rund 19.000 Euro kamen für den guten Zweck zusammen. Herzlichen
              Dank an alle Bieterinnen und Bieter, Partner und Gäste.
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold uppercase">Ablauf</h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {schedule.map((s) => (
              <li key={s.time} className="grid grid-cols-[68px_1fr] gap-4 py-3.5">
                <span className="font-display text-lg font-semibold">{s.time}h</span>
                <span className="font-semibold text-white">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="bilder-h" className="border-t border-line py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <SectionTitle id="bilder-h" eyebrow={`${racingPhotos.length} Bilder · zum Vergrößern anklicken`} title="Impressionen" />
          <div className="mt-10 md:mt-14">
            <Gallery color photos={racingPhotos} />
          </div>
        </div>
      </section>

      <div className="border-t border-line py-10 text-center">
        <Link href="/archiv" className="border-b border-dim pb-1 text-xs uppercase tracking-[0.24em] text-muted no-underline hover:text-white">
          Alle Editionen im Archiv →
        </Link>
      </div>
    </PageShell>
  );
}
