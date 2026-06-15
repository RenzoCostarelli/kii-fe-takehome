import { Link } from "react-router-dom";
import { formatUSD } from "@/app/utils/format";
import TokenIcon from "@/components/TokenIcon";

interface TokenCardProps {
  symbol: string;
  rate: number;
}

export default function TokenCard({ symbol, rate }: TokenCardProps) {
  return (
    <Link
      to={`/token/${symbol}`}
      className="group flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-left transition-colors hover:border-neutral-500/40 hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-white w-full"
      aria-label={`View ${symbol} details, current rate ${formatUSD(rate)}`}
    >
      <div className="flex items-center gap-3">
        <TokenIcon symbol={symbol} size={36} />
        <span className="font-semibold text-white">{symbol}</span>
      </div>
      <div className="text-right">
        <div className="font-mono text-sm font-semibold text-gray-100">
          {formatUSD(rate)}
        </div>
        <div className="text-xs text-gray-500">per token</div>
      </div>
    </Link>
  );
}
