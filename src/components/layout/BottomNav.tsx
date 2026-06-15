import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useConnection, useConnect, useConnectors, useDisconnect } from "wagmi";
import { toast } from "sonner";
import { cn } from "@/app/utils/cn";
import {
  SwapIcon,
  CoinsIcon,
  ClockIcon,
  WalletIcon,
} from "@/components/ui/icons";

interface BottomNavLinkProps {
  to: string;
  end?: boolean;
  icon: (isActive: boolean) => React.ReactNode;
  label: string;
}

function BottomNavLink({ to, end, icon, label }: BottomNavLinkProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "flex flex-1 flex-col items-center gap-1 px-4 py-3 text-xs font-medium transition-colors focus:outline-none",
          isActive
            ? "bg-clip-text text-transparent bg-linear-to-r from-purple-400 to-blue-400"
            : "text-gray-400 hover:text-white",
        )
      }
    >
      {({ isActive }) => (
        <>
          {icon(isActive)}
          <span>{label}</span>
        </>
      )}
    </NavLink>
  );
}

function WalletTab() {
  const { address, isConnected } = useConnection();
  const { mutate: connect, isPending, error } = useConnect();
  const connectors = useConnectors();
  const { mutate: disconnect } = useDisconnect();

  useEffect(() => {
    if (error) {
      toast.error(error.message ?? "Failed to connect wallet");
    }
  }, [error]);

  const injectedConnector =
    connectors.find((c) => c.id === "io.metamask") ??
    connectors.find((c) => c.type === "injected") ??
    connectors[0];

  function handleClick() {
    if (isConnected) {
      disconnect();
    } else if (injectedConnector) {
      connect({ connector: injectedConnector });
    }
  }

  const shortAddress =
    isConnected && address
      ? `${address.slice(0, 4)}…${address.slice(-3)}`
      : null;

  return (
    <button
      onClick={handleClick}
      disabled={isPending || (!isConnected && !injectedConnector)}
      className="group flex flex-1 flex-col items-center gap-1 px-4 py-3 text-xs font-medium transition-colors focus:outline-none disabled:opacity-50 text-gray-400 hover:text-white"
      aria-label={isConnected ? "Disconnect wallet" : "Connect wallet"}
    >
      <span className="relative">
        <WalletIcon className="size-4" />
        {isConnected && (
          <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-400 ring-1 ring-gray-950" />
        )}
      </span>

      {isPending && <span>Connecting…</span>}

      {!isPending && !isConnected && <span>Connect</span>}

      {!isPending && isConnected && (
        <>
          <span className="group-hover:hidden">{shortAddress}</span>
          <span className="hidden group-hover:inline text-red-400">
            Disconnect
          </span>
        </>
      )}
    </button>
  );
}

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-neutral-800 bg-neutral-950/95"
      aria-label="Main navigation"
    >
      <BottomNavLink
        to="/"
        end
        icon={(isActive) => <SwapIcon className="size-4" gradient={isActive} />}
        label="Sell"
      />
      <BottomNavLink
        to="/tokens"
        icon={(isActive) => (
          <CoinsIcon className="size-4" gradient={isActive} />
        )}
        label="Tokens"
      />
      <BottomNavLink
        to="/history"
        icon={(isActive) => (
          <ClockIcon className="size-4" gradient={isActive} />
        )}
        label="History"
      />

      <WalletTab />
    </nav>
  );
}
