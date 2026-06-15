import { useQuery } from "@tanstack/react-query";
import { getRates } from "../services/rates.services";

export function useRates() {
  return useQuery({
    queryKey: ["rates"],
    queryFn: getRates,
    refetchInterval: 30000,
  });
}
