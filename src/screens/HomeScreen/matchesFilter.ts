export type Categories = { label: string; value: string }[];

export function matchesFilter(
  tags: string[],
  filter: string,
  categories: Categories
) {
  if (filter === "all") return true;
  if (filter === "others") {
    return !categories.some(({ value }) => tags.includes(value));
  }
  return tags.includes(filter);
}
