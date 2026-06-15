export type SortKey = "default" | "az" | "za" | "price-asc" | "price-desc";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "default", label: "Sort by" },
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
  { value: "price-asc", label: "Price: High to low" },
  { value: "price-desc", label: "Price: Low to high" },
];
