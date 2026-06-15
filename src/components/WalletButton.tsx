import { useEffect } from "react";
import { useConnection, useConnect, useDisconnect, useConnectors } from "wagmi";
import { toast } from "sonner";
import Button from "./ui/Button";

function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export default function WalletButton() {
  const { address, isConnected } = useConnection();
  const { mutate: connect, isPending, error } = useConnect();
  const { mutate: disconnect } = useDisconnect();
  const connectors = useConnectors();

  useEffect(() => {
    if (error) {
      toast.error(error.message ?? "Failed to connect wallet");
    }
  }, [error]);

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-mono">
          <span className="size-1.5 rounded-full bg-emerald-400 inline-block" />
          {truncateAddress(address)}
        </span>
        <button
          onClick={() => disconnect()}
          className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          aria-label="Disconnect wallet"
        >
          Disconnect
        </button>
      </div>
    );
  }

  const injectedConnector =
    connectors.find((c) => c.id === "io.metamask") ??
    connectors.find((c) => c.type === "injected") ??
    connectors[0];

  return (
    <Button
      onClick={() =>
        injectedConnector && connect({ connector: injectedConnector })
      }
      disabled={isPending || !injectedConnector}
      className="w-max mx-auto hover:scale-105"
    >
      {isPending ? "Connecting…" : "Connect Wallet"}
    </Button>
  );
}
