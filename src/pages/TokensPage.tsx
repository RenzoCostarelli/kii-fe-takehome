import { useRates } from "@/app/hooks/useRates";
import RatesRefreshStatus from "@/components/RatesRefreshStatus";
import TokenCard from "@/components/TokenCard";
import TokensFilters from "@/components/TokensFilters";
import type { SortKey } from "@/components/tokenSortOptions";
import TokensSkeleton from "@/components/TokensSkeleton";
import { CoinsIcon } from "@/components/ui/icons";
import Title from "@/components/ui/Title";
import { useState } from "react";

export default function TokensPage() {
  const { data: rates, isLoading, isError } = useRates();
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("default");

  const tokens = rates ? Object.entries(rates as Record<string, number>) : [];

  const filteredTokens = (
    search.trim()
      ? tokens.filter(([symbol]) =>
          symbol.toLowerCase().includes(search.trim().toLowerCase()),
        )
      : tokens
  ).sort((a, b) => {
    if (sortKey === "az") return a[0].localeCompare(b[0]);
    if (sortKey === "za") return b[0].localeCompare(a[0]);
    if (sortKey === "price-asc") return a[1] - b[1];
    if (sortKey === "price-desc") return b[1] - a[1];
    return 0;
  });

  return (
    <div className="mx-auto flex h-[calc(100svh-6.5rem)] max-w-2xl flex-col overflow-hidden">
      <div className="mb-6 flex shrink-0 items-center justify-between">
        <Title>
          <CoinsIcon className="size-4" /> Available Tokens
        </Title>
        <RatesRefreshStatus />
      </div>

      <div className="shrink-0">
        <TokensFilters
          search={search}
          onSearchChange={setSearch}
          sortKey={sortKey}
          onSortChange={setSortKey}
        />
      </div>

      <section className="flex-1 overflow-y-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {isLoading && <TokensSkeleton />}

        {isError && (
          <p role="alert" className="text-gray-500 text-sm">
            Could not load token rates.
          </p>
        )}

        {!isLoading && !isError && (
          <div className="space-y-2 pb-2">
            {filteredTokens.length > 0 ? (
              filteredTokens.map(([symbol, rate]) => (
                <TokenCard key={symbol} symbol={symbol} rate={rate} />
              ))
            ) : (
              <p className="text-sm text-gray-500">
                No tokens match &ldquo;{search}&rdquo;.
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
