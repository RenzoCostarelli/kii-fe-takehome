import type { RatesResponse } from "../types";

export async function getRates(): Promise<RatesResponse> {
  const response = await fetch("https://rates.pay.kiichain.io/rates");

  if (!response.ok) {
    throw new Error("Failed to fetch rates");
  }

  return response.json() as Promise<RatesResponse>;
}
