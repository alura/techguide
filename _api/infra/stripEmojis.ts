// Titles copied from YouTube and blogs come with emojis, which the brand does
// not use. Built from a string because the project compiles to ES5.
const EMOJI = new RegExp(
  "(?:(?![\\u00a9\\u00ae\\u2122])\\p{Extended_Pictographic}|\\p{Emoji_Modifier}|\\p{Regional_Indicator}|\\ufe0f|\\u200d|\\u20e3)+",
  "gu"
);

export function stripEmojis(text: string): string {
  if (typeof text !== "string" || text.search(EMOJI) === -1) return text;

  return text
    .replace(EMOJI, " ")
    .replace(/\s+/g, " ")
    .replace(/ ([,.!?;:])(?=\s|$)/g, "$1")
    .trim();
}
