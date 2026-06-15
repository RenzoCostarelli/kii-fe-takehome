import { useEffect } from "react";
import { useAccount } from "wagmi";
import { useSellHistory } from "@/app/hooks/useSellHistory";
import { formatUSD, formatAmount, formatDate } from "@/app/utils/format";
import WalletButton from "@/components/WalletButton";
import TokenIcon from "@/components/TokenIcon";
import { cn } from "@/app/utils/cn";
import Title from "@/components/ui/Title";
import { ClockIcon } from "@/components/ui/icons";

export default function HistoryPage() {
  const { isConnected } = useAccount();
  const { history, refreshHistory } = useSellHistory();

  useEffect(() => {
    refreshHistory();
  }, [refreshHistory]);

  if (!isConnected) {
    return (
      <div className="mx-auto max-w-2xl text-center space-y-6 pt-16">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-gray-800">
          <svg
            className="size-8 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Connect your wallet</h1>
          <p className="mt-2 text-sm text-gray-400">
            Your sell history is tied to your wallet address. Connect to view
            your past orders.
          </p>
        </div>
        <div className="flex justify-center">
          <WalletButton />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Title>
        <ClockIcon className="size-4" /> Sell History
      </Title>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 px-8 py-16 text-center space-y-2">
          <p className="text-gray-400 font-medium">No sell orders yet</p>
          <p className="text-sm text-gray-600">
            Submit a sell order on the Sell page to see it here.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" aria-label="Sell history">
              <thead>
                <tr className="border-b border-gray-800 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th scope="col" className="px-5 py-3">
                    Token
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    USD Value
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    Date &amp; Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.map((order, idx) => (
                  <tr
                    key={order.id}
                    className={cn(
                      "border-b border-gray-800/50",
                      idx % 2 !== 0 && "bg-gray-800/20",
                    )}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <TokenIcon symbol={order.symbol} size={28} />
                        <span className="font-semibold text-white">
                          {order.symbol}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-gray-200">
                      {formatAmount(order.amount)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-emerald-400">
                      {formatUSD(order.usdValue)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-gray-400">
                      {formatDate(order.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
