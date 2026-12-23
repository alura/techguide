// Single source for the brand. Components use `colors` and `fonts`, never a
// fixed value, so changing the brand means changing only this file.
//
// Light theme: add a `light` object with the same keys to `themes` and render
// cssVariables("light") under its own selector in GlobalStyle.
const dark = {
  background: "#0c0c0e",
  panel: "#131416",
  surface: "#1b1c1e",
  surfaceHover: "#222326",
  line: "#292b2e",
  lineStrong: "#3a3b40",
  title: "#f4f5f6",
  text: "#b1b2b9",
  textMuted: "#888d96",
  // Main button
  action: "#0429bc",
  actionHover: "#1f53e5",
  onAction: "#ecf2fd",
  // Links and highlighted words
  accent: "#7a9ff0",
  focus: "#4878ea",
  // Selected filter
  selected: "#f4f5f6",
  onSelected: "#0c0c0e",
  // Blocks of the T. Written as "r, g, b" to be used with withAlpha()
  block: "31, 83, 229",
  blockSide: "244, 245, 246",
  overlay: "rgba(12, 12, 14, .7)",
  danger: "#ff6b6b",
  // 7 Days of Code has its own brand color
  sevenDaysOfCode: "#f9ff00",
  onSevenDaysOfCode: "#0c0c0e",
  fiap: "#ed185b",
  // Career areas, by the tag used in the guide YAML
  "area-ia": "#4fb3d9",
  "area-data": "#e65f6c",
  "area-back-end": "#9775ea",
  "area-design": "#4a90e2",
  "area-front-end": "#e07a3f",
  "area-mobile": "#4fd1c5",
  "area-management": "#819ec3",
  "area-devops": "#d6d34a",
  "area-cloud": "#89f336",
  "area-infosec": "#898989",
  // Content types, by the GraphQL enum. Same lightness and intensity for all,
  // only the hue changes. Written as "r, g, b" to be used with withAlpha()
  "type-COURSE": "169, 202, 255",
  "type-ALURAPLUS": "195, 194, 255",
  "type-CHALLENGE": "218, 186, 255",
  "type-PODCAST": "240, 179, 234",
  "type-YOUTUBE": "255, 175, 206",
  "type-ARTICLE": "115, 222, 233",
  "type-BOOK": "122, 224, 205",
  "type-SITE": "135, 213, 255",
  "type-CONTENT": "177, 178, 185",
};

type Theme = typeof dark;
type ColorName = keyof Theme;

export const themes: { dark: Theme } = { dark };

const variableName = (name: string) => `--color-${name}`;

export function cssVariables(theme: keyof typeof themes) {
  return Object.entries(themes[theme])
    .map(([name, value]) => `${variableName(name)}: ${value};`)
    .join("\n");
}

export const colors = Object.fromEntries(
  Object.keys(dark).map((name) => [name, `var(${variableName(name)})`])
) as Record<ColorName, string>;

export const withAlpha = (name: ColorName, alpha: number) =>
  `rgba(${colors[name]}, ${alpha})`;

// Higher priority in the guide YAML (1 to 10) means a stronger block
export function blockColor(priority: number, main: boolean) {
  const alpha = 0.15 + ((Math.min(10, Math.max(1, priority)) - 1) / 9) * 0.7;
  return main
    ? withAlpha("block", alpha)
    : withAlpha("blockSide", alpha * 0.26);
}

// Optional cards: only an outline and a light tint, whatever the priority
export function optionalBlock(main: boolean) {
  return {
    background: main ? withAlpha("block", 0.1) : withAlpha("blockSide", 0.03),
    border: `1px dashed ${main ? colors.accent : colors.textMuted}`,
  };
}

const AREAS = [
  "ia",
  "data",
  "back-end",
  "design",
  "front-end",
  "mobile",
  "management",
  "devops",
  "cloud",
  "infosec",
];

// Areas without a filter of their own in the home
const AREA_LABELS = { devops: "DevOps", cloud: "Cloud", infosec: "Infosec" };

type Filters = { label: string; value: string }[];

// The first area in the list wins when the guide has more than one tag. The name
// comes from the filters of the home, already translated.
export function areaOf(tags: string[], filters: Filters) {
  const area = AREAS.find((name) => tags.includes(name)) ?? "others";
  return {
    label:
      AREA_LABELS[area] ?? filters.find(({ value }) => value === area)?.label,
    color: colors[`area-${area}` as ColorName] ?? colors.textMuted,
  };
}

export const fonts = {
  title: "'Encode Sans', 'Segoe UI', sans-serif",
  text: "'Roboto Flex', 'Segoe UI', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
  url: "https://fonts.googleapis.com/css2?family=Encode+Sans:wght@200;300;400;500&family=JetBrains+Mono:wght@400;500&family=Roboto+Flex:opsz,wght@8..144,400;8..144,500;8..144,600&display=swap",
};

// Tags and labels: career areas, content types and levels
export const labelStyle = {
  fontFamily: fonts.mono,
  fontWeight: "500",
  letterSpacing: "-0.04em",
  textTransform: "uppercase",
} as const;
