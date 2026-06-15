import { useParams, Link } from "react-router-dom";
import { useRates } from "@/app/hooks/useRates";
import { formatUSD } from "@/app/utils/format";
import RatesRefreshStatus from "@/components/RatesRefreshStatus";
import TokenIcon from "@/components/TokenIcon";
import Button from "@/components/ui/Button";

export default function TokenDetailPage() {
  const { symbol } = useParams<{ symbol: string }>();
  const { data: rates, isLoading, isError } = useRates();

  const rate =
    symbol && rates ? (rates as Record<string, number>)[symbol] : undefined;
  const found = rate !== undefined;

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link
        to="/tokens"
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
      >
        ← Go Back
      </Link>

      <div className="rounded-2xl  border-shadow bg-neutral-900 p-8 text-center space-y-6">
        {isLoading && (
          <div
            className="animate-pulse space-y-4"
            aria-label="Loading token details"
          >
            <div className="mx-auto size-20 rounded-full bg-gray-800" />
            <div className="h-8 w-32 mx-auto rounded bg-gray-800" />
            <div className="h-6 w-48 mx-auto rounded bg-gray-800" />
          </div>
        )}

        {isError && !isLoading && (
          <p role="alert" className="text-red-400">
            Failed to load token rates. Please try again.
          </p>
        )}

        {!isLoading && !isError && !found && (
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white">Token not found</h1>
            <p className="text-gray-400 text-sm">
              "{symbol}" is not listed in the current rates.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block text-sm text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
            >
              View available tokens
            </Link>
          </div>
        )}

        {!isLoading && !isError && found && (
          <>
            <div className="p-2 rounded-full w-max mx-auto bg-neutral-50">
              <TokenIcon symbol={symbol!} size={80} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">{symbol}</h1>
              <p className="mt-1 text-sm text-gray-400">
                Current exchange rate
              </p>
            </div>

            <div
              className="rounded-xl bg-kii-gradient px-6 py-4"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="font-mono text-4xl font-bold text-white">
                {formatUSD(rate!)}
              </div>
              <div className="mt-1 text-sm text-white">per {symbol}</div>
            </div>

            <div className="flex justify-center">
              <RatesRefreshStatus />
            </div>
            <div className="w-full flex">
              <Button href={`/?token=${symbol}`}>Sell {symbol}</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
