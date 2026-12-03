import type { CSSProperties } from "react";

/**
 * Background options for the event page hero, chosen by the organizer in the
 * manager app. Only ids from the lists below are stored and applied, never
 * CSS written by the organizer.
 *
 * This module is the single source for the palette and the patterns: the
 * manager app should use the same definitions for its picker and preview.
 *
 * uhool-server stores and validates the same ids
 * (src/database/entities/event-page-theme.ts): keep both lists in step.
 */

/* --------------------------------------------------------------------------
   Palette
   -------------------------------------------------------------------------- */

export type TextTone = "light" | "dark";

type HeroColorDefinition = {
  /** Name shown in the manager app's picker. */
  name: string;
  /** Background color. */
  base: string;
  /** Text color tone that stays readable on `base`. */
  text: TextTone;
  /**
   * Draw borders and shadows in white: the default black ones disappear on
   * very dark backgrounds.
   */
  lightOutline?: boolean;
};

export const HERO_COLORS = {
  pink: { name: "Rosa", base: "#D6246E", text: "light" },
  black: { name: "Preto", base: "#0E0E10", text: "light", lightOutline: true },
  purple: { name: "Roxo", base: "#5B2A86", text: "light" },
  blue: { name: "Azul", base: "#1F4FB8", text: "light" },
  green: { name: "Verde", base: "#13734F", text: "light" },
  yellow: { name: "Amarelo", base: "#FFD23F", text: "dark" },
  orange: { name: "Laranja", base: "#FF8A3D", text: "dark" },
  pinkLight: { name: "Rosa claro", base: "#FF8FB8", text: "dark" },
  lilac: { name: "Lilás", base: "#C9BFE6", text: "dark" },
  cream: { name: "Creme", base: "#FFF4DC", text: "dark" },
} as const satisfies Record<string, HeroColorDefinition>;

export type HeroColor = keyof typeof HERO_COLORS;

/** Pattern lines: a translucent shade of the text tone, so text stays readable. */
const INK: Record<TextTone, string> = {
  light: "rgba(255, 255, 255, .16)",
  dark: "rgba(14, 14, 16, .14)",
};

/* --------------------------------------------------------------------------
   Patterns (pure CSS, drawn with the --hero-ink color)
   -------------------------------------------------------------------------- */

type PatternDefinition = {
  name: string;
  backgroundImage: string;
  backgroundSize: string;
  backgroundPosition?: string;
};

const ink = "var(--hero-ink)";

export const HERO_PATTERNS = {
  dots: {
    name: "Bolinhas",
    backgroundImage: `radial-gradient(${ink} 3px, transparent 3.5px)`,
    backgroundSize: "24px 24px",
  },
  halftone: {
    name: "Meio-tom",
    backgroundImage:
      `radial-gradient(${ink} 22%, transparent 23%),` +
      `radial-gradient(${ink} 22%, transparent 23%)`,
    backgroundSize: "28px 28px",
    backgroundPosition: "0 0, 14px 14px",
  },
  rings: {
    name: "Anéis",
    backgroundImage: `radial-gradient(circle, transparent 8px, ${ink} 9px 12px, transparent 13px)`,
    backgroundSize: "40px 40px",
  },
  grid: {
    name: "Quadriculado",
    backgroundImage:
      `linear-gradient(${ink} 2px, transparent 2px),` +
      `linear-gradient(90deg, ${ink} 2px, transparent 2px)`,
    backgroundSize: "32px 32px",
  },
  crosshatch: {
    name: "Treliça",
    backgroundImage:
      `repeating-linear-gradient(45deg, ${ink} 0 2px, transparent 2px 22px),` +
      `repeating-linear-gradient(-45deg, ${ink} 0 2px, transparent 2px 22px)`,
    backgroundSize: "auto",
  },
  diagonalStripes: {
    name: "Listras diagonais",
    backgroundImage: `repeating-linear-gradient(45deg, ${ink} 0 12px, transparent 12px 28px)`,
    backgroundSize: "auto",
  },
  horizontalStripes: {
    name: "Listras horizontais",
    backgroundImage: `repeating-linear-gradient(0deg, ${ink} 0 10px, transparent 10px 30px)`,
    backgroundSize: "auto",
  },
  checker: {
    name: "Xadrez",
    backgroundImage: `conic-gradient(${ink} 25%, transparent 0 50%, ${ink} 0 75%, transparent 0)`,
    backgroundSize: "48px 48px",
  },
  diamonds: {
    name: "Losangos",
    backgroundImage:
      `linear-gradient(135deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(225deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(315deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(45deg, ${ink} 25%, transparent 25%)`,
    backgroundSize: "40px 40px",
  },
  triangles: {
    name: "Triângulos",
    backgroundImage: `linear-gradient(45deg, ${ink} 50%, transparent 50%)`,
    backgroundSize: "32px 32px",
  },
  zigzag: {
    name: "Zigue-zague",
    backgroundImage:
      `linear-gradient(135deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(225deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(315deg, ${ink} 25%, transparent 25%),` +
      `linear-gradient(45deg, ${ink} 25%, transparent 25%)`,
    backgroundSize: "32px 32px",
    backgroundPosition: "-16px 0, -16px 0, 0 0, 0 0",
  },
  waves: {
    name: "Ondas",
    backgroundImage: `radial-gradient(circle at 50% 0, transparent 13px, ${ink} 14px 18px, transparent 19px)`,
    backgroundSize: "40px 20px",
  },
} as const satisfies Record<string, PatternDefinition>;

export type PatternId = keyof typeof HERO_PATTERNS;

/* --------------------------------------------------------------------------
   Background setting
   -------------------------------------------------------------------------- */

export type HeroBackground =
  | { type: "image-blur" }
  | { type: "color"; color: HeroColor }
  | { type: "pattern"; pattern: PatternId; color: HeroColor };

export const DEFAULT_HERO_BACKGROUND: HeroBackground = { type: "image-blur" };

/** Used when the setting cannot be applied (no photo, unknown value). */
const FALLBACK_COLOR: HeroColor = "pink";

const isHeroColor = (value: unknown): value is HeroColor =>
  typeof value === "string" && Object.hasOwn(HERO_COLORS, value);

const isPatternId = (value: unknown): value is PatternId =>
  typeof value === "string" && Object.hasOwn(HERO_PATTERNS, value);

/**
 * Reads a background setting from untrusted input (such as a preview link),
 * keeping only known types and ids. Anything else gives null.
 */
export function parseHeroBackground(value: unknown): HeroBackground | null {
  if (typeof value !== "object" || value === null) return null;
  const setting = value as Record<string, unknown>;
  switch (setting.type) {
    case "image-blur":
      return { type: "image-blur" };
    case "color":
      return isHeroColor(setting.color)
        ? { type: "color", color: setting.color }
        : null;
    case "pattern":
      return isPatternId(setting.pattern) && isHeroColor(setting.color)
        ? { type: "pattern", pattern: setting.pattern, color: setting.color }
        : null;
    default:
      return null;
  }
}

export type ResolvedHeroBackground = {
  /** Show the event's photo, blurred, behind the hero. */
  blurredImage: boolean;
  textTone: TextTone;
  /** Borders and shadows in white instead of black. */
  lightOutline: boolean;
  style: CSSProperties;
};

/**
 * Turns the stored setting into what the hero renders. Anything unknown or
 * not applicable (such as a blurred image without a photo) falls back to the
 * default color, so a bad value never breaks the page.
 */
export function resolveHeroBackground(
  background: HeroBackground | null | undefined,
  hasPhoto: boolean,
): ResolvedHeroBackground {
  const setting = background ?? DEFAULT_HERO_BACKGROUND;

  if (setting.type === "image-blur" && hasPhoto) {
    // The backdrop image is dark, so the text is always light.
    return {
      blurredImage: true,
      textTone: "light",
      lightOutline: false,
      style: {},
    };
  }

  const colorId =
    setting.type !== "image-blur" && isHeroColor(setting.color)
      ? setting.color
      : FALLBACK_COLOR;
  const color: HeroColorDefinition = HERO_COLORS[colorId];
  const style: CSSProperties & Record<`--${string}`, string> = {
    "--hero-base": color.base,
    "--hero-ink": INK[color.text],
  };

  if (setting.type === "pattern" && isPatternId(setting.pattern)) {
    const pattern: PatternDefinition = HERO_PATTERNS[setting.pattern];
    style.backgroundImage = pattern.backgroundImage;
    style.backgroundSize = pattern.backgroundSize;
    if (pattern.backgroundPosition) {
      style.backgroundPosition = pattern.backgroundPosition;
    }
  }

  return {
    blurredImage: false,
    textTone: color.text,
    lightOutline: color.lightOutline ?? false,
    style,
  };
}
