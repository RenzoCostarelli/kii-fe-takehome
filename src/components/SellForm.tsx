import { cn } from "@/app/utils/cn";
import { formatUSD } from "@/app/utils/format";
import TokenSelect from "@/components/TokenSelect";
import TokenSuggestions from "@/components/TokenSuggestions";
import { useEffect, useRef } from "react";
import Button from "./ui/Button";

interface Props {
  tokens: [string, number][];
  selectedToken: string;
  rate: number;
  amount: string;
  onAmountChange: (value: string) => void;
  amountNum: number;
  usdEquivalent: number;
  isLoading: boolean;
  isError: boolean;
  onTokenSelect: (token: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SellForm({
  tokens,
  selectedToken,
  rate,
  amount,
  onAmountChange,
  amountNum,
  usdEquivalent,
  isLoading,
  isError,
  onTokenSelect,
  onSubmit,
}: Props) {
  const amountRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (selectedToken) {
      amountRef.current?.focus();
    }
  }, [selectedToken]);

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border-shadow bg-linear-to-br from-transparent to-neutral-950 p-6 space-y-5"
      aria-label="Sell token form"
    >
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-300">Token</label>
        <TokenSuggestions
          tokens={tokens}
          selected={selectedToken}
          onSelect={onTokenSelect}
        />
        <TokenSelect
          tokens={tokens}
          value={selectedToken}
          onChange={onTokenSelect}
          disabled={isLoading || isError}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="amount-input"
          className="block text-sm font-medium text-gray-300"
        >
          Amount
        </label>
        <input
          ref={amountRef}
          id="amount-input"
          type="number"
          min="0"
          step="any"
          placeholder="0.00"
          value={amount}
          onChange={(e) => onAmountChange(e.target.value)}
          onWheel={(e) => (e.target as HTMLInputElement).blur()}
          className="w-full rounded-lg bg-neutral-900 px-3 py-2.5 text-white placeholder-gray-500 focus:bg-kii-gradient-shadow focus:outline-none focus-visible:ring-2 focus-visible:bg-kii-gradient-shadow focus-visible:bg-neutral-950 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
      </div>

      <div
        className="px-4 py-3 flex items-center justify-between"
        aria-live="polite"
        aria-atomic="true"
      >
        <span
          className={cn(
            "text-sm text-gray-400 font-bold transition-colors",
            amountNum > 0 && "text-white",
          )}
        >
          USD
        </span>
        <span className="font-mono text-lg font-semibold text-white">
          {amountNum > 0 ? formatUSD(usdEquivalent) : "."}
        </span>
      </div>

      {selectedToken && rate > 0 && (
        <p className="text-xs text-gray-500 -mt-2">
          1 {selectedToken} = {formatUSD(rate)}
        </p>
      )}

      <Button
        type="submit"
        disabled={!selectedToken || amountNum <= 0 || isLoading}
      >
        Confirm Sell Order
      </Button>

      {isError && (
        <p role="alert" className="text-sm text-red-400 text-center">
          Failed to load rates. Please try again.
        </p>
      )}
    </form>
  );
}
