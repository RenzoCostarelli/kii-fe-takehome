import { useState, useCallback } from "react";
import { useAccount } from "wagmi";
import { getHistory, saveOrder } from "../utils/storage";
import type { SellOrder } from "../types";

export function useSellHistory() {
  const { address } = useAccount();

  const [history, setHistory] = useState<SellOrder[]>(() =>
    address ? getHistory(address) : []
  );

  const addOrder = useCallback(
    (order: Omit<SellOrder, "id" | "walletAddress" | "timestamp">) => {
      if (!address) return;
      const newOrder: SellOrder = {
        ...order,
        id: crypto.randomUUID(),
        walletAddress: address,
        timestamp: Date.now(),
      };
      saveOrder(newOrder);
      setHistory(getHistory(address));
    },
    [address]
  );

  const refreshHistory = useCallback(() => {
    if (address) {
      setHistory(getHistory(address));
    } else {
      setHistory([]);
    }
  }, [address]);

  return { history, addOrder, refreshHistory };
}
