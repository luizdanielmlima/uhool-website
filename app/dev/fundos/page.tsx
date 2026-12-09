import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HERO_COLORS,
  HERO_PATTERNS,
  type HeroBackground,
  type HeroColor,
  type PatternId,
  resolveHeroBackground,
} from "@/lib/events/hero-background";

export const metadata: Metadata = { title: "Fundos do hero — Uhool (dev)" };

const colors = Object.keys(HERO_COLORS) as HeroColor[];
const patterns = Object.keys(HERO_PATTERNS) as PatternId[];

function Swatch({ background, label }: { background: HeroBackground; label: string }) {
  const hero = resolveHeroBackground(background, false);
  return (
    <div
      className={`bg-preview__tile event-hero--text-${hero.textTone}`}
      style={hero.style}
      title={label}
    >
      <span className="bg-preview__sample">Aa</span>
    </div>
  );
}

/** Every hero background option side by side. Development only. */
export default function HeroBackgroundsPreview() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="bg-preview">
      <h1 className="section-title">Fundos do hero</h1>
      <p>
        {colors.length} cores e {patterns.length} padrões, definidos em{" "}
        <code>lib/events/hero-background.ts</code>.
      </p>

      <h2 className="bg-preview__heading">Cor sólida</h2>
      <div className="bg-preview__row">
        {colors.map((color) => (
          <figure className="bg-preview__item" key={color}>
            <Swatch background={{ type: "color", color }} label={color} />
            <figcaption>
              {HERO_COLORS[color].name} <code>{color}</code>
            </figcaption>
          </figure>
        ))}
      </div>

      {patterns.map((pattern) => (
        <section key={pattern}>
          <h2 className="bg-preview__heading">
            {HERO_PATTERNS[pattern].name} <code>{pattern}</code>
          </h2>
          <div className="bg-preview__row">
            {colors.map((color) => (
              <Swatch
                key={color}
                background={{ type: "pattern", pattern, color }}
                label={`${pattern} / ${color}`}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
