import { useRates } from "@/app/hooks/useRates";
import { useSellHistory } from "@/app/hooks/useSellHistory";
import type { SellSuccessData } from "@/components/SellSuccessOverlay";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

export function useSellForm(options?: { initialToken?: string }) {
  const [searchParams] = useSearchParams();
  const { data: rates, isLoading, isError } = useRates();
  const { addOrder } = useSellHistory();

  const tokens = useMemo(
    () => (rates ? Object.entries(rates as Record<string, number>) : []),
    [rates],
  );

  const [manualToken, setManualToken] = useState<string>(
    options?.initialToken ?? "",
  );
  const [amount, setAmount] = useState<string>("");
  const [successData, setSuccessData] = useState<SellSuccessData | null>(null);
  const [isAnimIn, setIsAnimIn] = useState(false);

  const selectedToken = useMemo(() => {
    const param = searchParams.get("token");
    if (param && rates && param in (rates as Record<string, number>)) {
      return param;
    }
    if (
      manualToken &&
      rates &&
      manualToken in (rates as Record<string, number>)
    ) {
      return manualToken;
    }
    return tokens[0]?.[0] ?? "";
  }, [searchParams, rates, tokens, manualToken]);

  const rate =
    selectedToken && rates
      ? ((rates as Record<string, number>)[selectedToken] ?? 0)
      : 0;
  const amountNum = parseFloat(amount) || 0;
  const usdEquivalent = amountNum * rate;

  useEffect(() => {
    if (!isAnimIn) return;
    const timer = setTimeout(() => {
      setIsAnimIn(false);
      setTimeout(() => setSuccessData(null), 500);
    }, 3500);
    return () => clearTimeout(timer);
  }, [isAnimIn]);

  function dismissAnimation() {
    setIsAnimIn(false);
    setTimeout(() => setSuccessData(null), 500);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedToken || amountNum <= 0) return;

    const orderData: SellSuccessData = {
      symbol: selectedToken,
      amount: amountNum,
      usdValue: usdEquivalent,
    };

    addOrder(orderData);

    setAmount("");

    setTimeout(() => {
      setSuccessData(orderData);
      setTimeout(() => setIsAnimIn(true), 50);
    }, 500);
  }

  return {
    tokens,
    selectedToken,
    rate,
    amount,
    onAmountChange: setAmount,
    amountNum,
    usdEquivalent,
    isLoading,
    isError,
    onTokenSelect: setManualToken,
    onSubmit: handleSubmit,
    successData,
    isAnimIn,
    dismissAnimation,
  };
}
