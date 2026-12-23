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
  // Blocks of the T
  block: "rgba(31, 83, 229, .5)",
  blockHover: "rgba(31, 83, 229, .75)",
  blockMuted: "rgba(244, 245, 246, .08)",
  overlay: "rgba(12, 12, 14, .7)",
  danger: "#ff6b6b",
  // 7 Days of Code has its own brand color
  sevenDaysOfCode: "#f9ff00",
  onSevenDaysOfCode: "#0c0c0e",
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

export const fonts = {
  title: "'Encode Sans', 'Segoe UI', sans-serif",
  text: "'Roboto Flex', 'Segoe UI', system-ui, sans-serif",
  mono: "'JetBrains Mono', monospace",
  url: "https://fonts.googleapis.com/css2?family=Encode+Sans:wght@200;300;400;500&family=JetBrains+Mono:wght@400;500&family=Roboto+Flex:opsz,wght@8..144,400;8..144,500;8..144,600&display=swap",
};
