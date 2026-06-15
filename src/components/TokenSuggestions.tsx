import { useMemo } from "react";
import { useSellHistory } from "@/app/hooks/useSellHistory";
import TokenIcon from "@/components/TokenIcon";
import { cn } from "@/app/utils/cn";

interface TokenSuggestionsProps {
  tokens: [string, number][];
  selected?: string;
  onSelect: (symbol: string) => void;
}

export default function TokenSuggestions({
  tokens,
  selected,
  onSelect,
}: TokenSuggestionsProps) {
  const { history } = useSellHistory();

  const suggestions = useMemo(() => {
    const rateMap = new Map(tokens);

    const recentSymbols: string[] = [];
    for (const order of history) {
      if (!recentSymbols.includes(order.symbol) && rateMap.has(order.symbol)) {
        recentSymbols.push(order.symbol);
        if (recentSymbols.length === 3) break;
      }
    }

    if (recentSymbols.length > 0) {
      return recentSymbols.map((s) => [s, rateMap.get(s)!] as [string, number]);
    }

    return [...tokens].sort(([, a], [, b]) => b - a).slice(0, 3);
  }, [tokens, history]);

  if (suggestions.length === 0) return null;

  return (
    <div
      className="flex gap-2 overflow-x-auto p-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
      role="group"
      aria-label="Token suggestions"
    >
      {suggestions.map(([symbol]) => (
        <button
          key={symbol}
          type="button"
          onClick={() => onSelect(symbol)}
          aria-pressed={symbol === selected}
          className={cn(
            "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
            symbol === selected
              ? "border-shadow bg-linear-to-br from-transparent to-slate-900/20 text-neutral-300"
              : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-neutral-50",
          )}
        >
          <TokenIcon symbol={symbol} size={16} />
          {symbol}
        </button>
      ))}
    </div>
  );
}
