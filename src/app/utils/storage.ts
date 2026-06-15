import type { SellOrder } from "../types";

function storageKey(address: string): string {
  return `kiichain_history_${address.toLowerCase()}`;
}

export function getHistory(address: string): SellOrder[] {
  try {
    const raw = localStorage.getItem(storageKey(address));
    if (!raw) return [];
    return JSON.parse(raw) as SellOrder[];
  } catch {
    return [];
  }
}

export function saveOrder(order: SellOrder): void {
  const history = getHistory(order.walletAddress);
  history.unshift(order);
  localStorage.setItem(storageKey(order.walletAddress), JSON.stringify(history));
}
