export type RatesResponse = Record<string, number>;

export interface SellOrder {
  id: string;
  symbol: string;
  amount: number;
  usdValue: number;
  timestamp: number;
  walletAddress: string;
}
