export interface AccentThemePreset {
  id: string;
  name: string;
  vibe: string;
  primary: string;
  primaryHover: string;
  soft: string;
  surface: string;
  border: string;
  deep: string;
  badgeBg: string;
  badgeText: string;
}

export const ACCENT_THEMES: Record<string, AccentThemePreset> = {
  "soft-rose": {
    id: "soft-rose",
    name: "Soft Rose",
    vibe: "Coquette Signature",
    primary: "#F472B6",
    primaryHover: "#EC4899",
    soft: "#FBCFE8",
    surface: "#FFF5F7",
    border: "#FCE7F3",
    deep: "#BE185D",
    badgeBg: "#FDF2F8",
    badgeText: "#DB2777",
  },
  "blush-peach": {
    id: "blush-peach",
    name: "Blush Peach",
    vibe: "Hangat & Manis",
    primary: "#FB7185",
    primaryHover: "#F43F5E",
    soft: "#FECDD3",
    surface: "#FFF5F6",
    border: "#FFE4E6",
    deep: "#BE123C",
    badgeBg: "#FFF1F2",
    badgeText: "#E11D48",
  },
  "strawberry-milk": {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    vibe: "Pastel Lembut",
    primary: "#E879A9",
    primaryHover: "#D95D94",
    soft: "#F8D0E2",
    surface: "#FFF6FA",
    border: "#FAE2ED",
    deep: "#9D2B5E",
    badgeBg: "#FDF2F7",
    badgeText: "#C03977",
  },
  "cotton-candy": {
    id: "cotton-candy",
    name: "Cotton Candy",
    vibe: "Ceria & Fresh",
    primary: "#EC4899",
    primaryHover: "#DB2777",
    soft: "#F9A8D4",
    surface: "#FDF2F8",
    border: "#FBCFE8",
    deep: "#9D174D",
    badgeBg: "#FCE7F3",
    badgeText: "#BE185D",
  },
  "lilac-pink": {
    id: "lilac-pink",
    name: "Lilac Pink",
    vibe: "Estetik Dreamy",
    primary: "#D875C7",
    primaryHover: "#C056B0",
    soft: "#F3D1EE",
    surface: "#FDF6FC",
    border: "#F7E1F4",
    deep: "#8E2A7F",
    badgeBg: "#FAF0F9",
    badgeText: "#AD3F9D",
  },
};

export function getAccentTheme(themeId?: string | null): AccentThemePreset {
  if (!themeId || !ACCENT_THEMES[themeId]) {
    return ACCENT_THEMES["soft-rose"];
  }
  return ACCENT_THEMES[themeId];
}

export function getThemeCssVariables(themeId?: string | null): Record<string, string> {
  const theme = getAccentTheme(themeId);
  return {
    "--accent-primary": theme.primary,
    "--accent-primary-hover": theme.primaryHover,
    "--accent-soft": theme.soft,
    "--accent-surface": theme.surface,
    "--accent-border": theme.border,
    "--accent-deep": theme.deep,
    "--accent-badge-bg": theme.badgeBg,
    "--accent-badge-text": theme.badgeText,
  };
}
