import Image from "next/image";
import type { Partner } from "@/content/partners";

/** Partnerlogos nach Stufen – gleiche Darstellung wie auf der Startseite. */
export function PartnerTiers({ tiers }: { tiers: { tier: string; partners: Partner[] }[] }) {
  return (
    <div className="space-y-14">
      {tiers.map((t, ti) => {
        const main = ti === 0;
        return (
          <div key={t.tier}>
            <h3 className="text-center text-[11px] uppercase tracking-[0.28em] text-dim">{t.tier}</h3>
            <ul className={main ? "mt-6 grid gap-4" : "mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-10"}>
              {t.partners.map((p) => {
                const ratio = p.w / p.h;
                const height = Math.round(Math.min(main ? 110 : 64, Math.max(main ? 40 : 22, Math.sqrt((main ? 28000 : 5200) / ratio))));
                return (
                  <li key={p.name}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={p.name}
                      className={main ? "card-dark logo-partner flex h-36 items-center justify-center px-8 sm:h-48" : "logo-partner block"}
                    >
                      <Image src={p.logo} alt={p.name} width={Math.round(height * ratio)} height={height} style={{ height, width: "auto" }} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
