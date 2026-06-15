import { useEffect, useState } from "react";
import { useRates } from "@/app/hooks/useRates";

export default function RatesRefreshStatus() {
  const { dataUpdatedAt, isFetching } = useRates();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!dataUpdatedAt) return;
    const update = () =>
      setElapsed(Math.floor((Date.now() - dataUpdatedAt) / 1000));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [dataUpdatedAt]);

  return (
    <div
      className="flex items-center gap-1.5 text-xs text-gray-500"
      aria-live="polite"
      aria-atomic="true"
    >
      {isFetching ? (
        <>
          <span
            className="inline-block size-3 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent"
            aria-hidden="true"
          />
          <span>Refreshing rates…</span>
        </>
      ) : dataUpdatedAt ? (
        <>
          <span
            className="size-1.5 rounded-full bg-emerald-400"
            aria-hidden="true"
          />
          <span>
            Last update{" "}
            {elapsed < 5
              ? "just now"
              : elapsed < 30
                ? `${elapsed}s ago`
                : `Refreshing rates…`}
          </span>
        </>
      ) : null}
    </div>
  );
}
