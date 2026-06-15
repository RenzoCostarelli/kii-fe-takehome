import { useEffect, useRef, useState } from "react";
import TokenIcon from "@/components/TokenIcon";
import { cn } from "@/app/utils/cn";

interface TokenSelectProps {
  tokens: [string, number][];
  value: string;
  onChange: (symbol: string) => void;
  disabled?: boolean;
}

export default function TokenSelect({
  tokens,
  value,
  onChange,
  disabled = false,
}: TokenSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchRef.current?.focus(), 0);
    }
  }, [open]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!disabled) setOpen((prev) => !prev);
    }
  }

  function handleSelect(symbol: string) {
    onChange(symbol);
    setOpen(false);
    setQuery("");
  }

  const filtered = query.trim()
    ? tokens.filter(([symbol]) =>
        symbol.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : tokens;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select token"
        disabled={disabled}
        onClick={() =>
          setOpen((prev) => {
            if (prev) setQuery("");
            return !prev;
          })
        }
        onKeyDown={handleKeyDown}
        className={cn(
          "flex w-full items-center justify-between rounded-lg bg-neutral-900 px-3 py-2.5 text-white transition-colors focus:outline-none",
          open ? "bg-kii-gradient-shadow" : "border-shadow",
        )}
      >
        <span className="flex items-center gap-2.5">
          {value && <TokenIcon symbol={value} />}
          <span className="font-medium">{value || "Select token"}</span>
        </span>
        <svg
          className={cn(
            "size-4 text-gray-400 transition-transform",
            open && "rotate-180",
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

      {open && (
        <div
          role="dialog"
          aria-label="Token search"
          className="absolute z-50 mt-1 w-full rounded-lg border border-white/20 bg-neutral-950/50 backdrop-blur-sm shadow-xl scrollbar-none"
        >
          <div className="p-2">
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                />
              </svg>
              <input
                ref={searchRef}
                type="text"
                role="searchbox"
                aria-label="Search tokens"
                aria-controls="token-listbox"
                placeholder="Search token..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    if (query) {
                      setQuery("");
                    } else {
                      setOpen(false);
                    }
                    e.stopPropagation();
                  }
                }}
                className="w-full rounded-md bg-neutral-900 py-1.5 pl-8 pr-3 text-sm text-white placeholder-gray-400 focus:bg-kii-gradient-shadow focus:outline-none focus-visible:ring-1 focus-visible:bg-kii-gradient-shadow"
              />
            </div>
          </div>

          <ul
            id="token-listbox"
            role="listbox"
            aria-label="Token options"
            className="max-h-52 overflow-auto py-1 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none]"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-sm text-gray-400">
                No tokens match &ldquo;{query}&rdquo;
              </li>
            ) : (
              filtered.map(([symbol]) => (
                <li
                  key={symbol}
                  role="option"
                  aria-selected={symbol === value}
                  onClick={() => handleSelect(symbol)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm text-white transition-colors hover:bg-neutral-900",
                    symbol === value && "bg-neutral-950 text-indigo-300",
                  )}
                >
                  <TokenIcon symbol={symbol} />
                  <span className="font-medium">{symbol}</span>
                  {symbol === value && (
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
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
