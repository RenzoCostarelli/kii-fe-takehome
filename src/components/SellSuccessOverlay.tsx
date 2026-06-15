import { cn } from "@/app/utils/cn";
import { formatUSD } from "@/app/utils/format";

export interface SellSuccessData {
  symbol: string;
  amount: number;
  usdValue: number;
}

interface Props {
  data: SellSuccessData;
  isAnimIn: boolean;
  onDismiss: () => void;
}

export default function SellSuccessOverlay({
  data,
  isAnimIn,
  onDismiss,
}: Props) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-999 flex flex-col items-center justify-center bg-linear-to-b from-neutral-900 to-gray-900 cursor-pointer transition-transform duration-500 ease-out",
        isAnimIn ? "translate-y-0" : "translate-y-full",
      )}
      onClick={onDismiss}
      aria-modal="true"
      role="dialog"
      aria-label="Sell order confirmed"
    >
      <div className="flex flex-col items-center gap-6 px-8 text-center">
        <div
          className={cn(
            "flex h-24 w-24 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/40 transition-transform duration-700 delay-300",
            isAnimIn ? "scale-100" : "scale-0",
          )}
        >
          <svg
            className="h-12 w-12 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <div
          className={cn(
            "transition-all duration-500 delay-500",
            isAnimIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <h2 className="mb-1 text-3xl font-bold text-white">
            Sell Confirmed!
          </h2>
          <p className="text-gray-400">
            Your order has been placed successfully
          </p>
        </div>

        <div
          className={cn(
            "w-full max-w-sm rounded-2xl border border-gray-700 bg-gray-800/80 px-8 py-5 transition-all duration-500 delay-700",
            isAnimIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-gray-400">Token</span>
            <span className="font-semibold text-white">{data.symbol}</span>
          </div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-gray-400">Amount</span>
            <span className="font-semibold text-white">{data.amount}</span>
          </div>
          <div className="flex items-center justify-between border-t border-gray-700 pt-3">
            <span className="text-gray-400">USD Value</span>
            <span className="text-lg font-bold text-green-400">
              {formatUSD(data.usdValue)}
            </span>
          </div>
        </div>

        <p
          className={cn(
            "text-sm text-gray-500 transition-opacity duration-500 delay-1000",
            isAnimIn ? "opacity-100" : "opacity-0",
          )}
        >
          Tap anywhere to close
        </p>
      </div>
    </div>
  );
}
