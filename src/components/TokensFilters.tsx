import { cn } from "@/app/utils/cn";
import { useEffect, useRef, useState } from "react";
import type { SortKey } from "./tokenSortOptions";
import { SORT_OPTIONS } from "./tokenSortOptions";

interface TokensFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  sortKey: SortKey;
  onSortChange: (key: SortKey) => void;
}

export default function TokensFilters({
  search,
  onSearchChange,
  sortKey,
  onSortChange,
}: TokensFiltersProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortKey)?.label ?? "Sort by";

  return (
    <div className="mb-2 flex gap-2 pl-1">
      <input
        type="search"
        placeholder="Search tokens…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search tokens"
        className="w-full rounded-lg bg-neutral-900 px-3 py-2.5 text-white placeholder-gray-500 border-shadow focus:bg-kii-gradient-shadow focus:outline-none focus-visible:ring-2 focus-visible:bg-kii-gradient-shadow focus-visible:bg-neutral-950 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />

      <div ref={sortRef} className="relative shrink-0 px-1">
        <button
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={sortOpen}
          aria-label="Ordenar tokens"
          onClick={() => setSortOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSortOpen(false);
          }}
          className={cn(
            "flex items-center gap-2 rounded-lg bg-neutral-900 px-3 py-2.5 text-white transition-colors focus:outline-none",
            sortOpen ? "bg-kii-gradient-shadow" : "border-shadow",
          )}
        >
          <span className="font-medium">{currentSortLabel}</span>
          <svg
            className={cn(
              "size-4 text-gray-400 transition-transform",
              sortOpen && "rotate-180",
            )}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {sortOpen && (
          <div
            role="dialog"
            aria-label="Opciones de ordenamiento"
            className="absolute right-0 z-50 mt-1 w-52 rounded-lg border border-white/20 bg-neutral-950/80 shadow-xl backdrop-blur-sm"
          >
            <ul role="listbox" aria-label="Ordenar por" className="py-1">
              {SORT_OPTIONS.filter((o) => o.value !== "default").map((opt) => (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={sortKey === opt.value}
                  onClick={() => {
                    onSortChange(opt.value);
                    setSortOpen(false);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center px-3 py-2 text-sm text-white transition-colors hover:bg-neutral-900",
                    sortKey === opt.value && "bg-neutral-950 text-indigo-300",
                  )}
                >
                  {opt.label}
                  {sortKey === opt.value && (
                    <svg
                      className="ml-auto size-4 text-indigo-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
