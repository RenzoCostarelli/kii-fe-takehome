import { TokenIcon as Web3TokenIcon } from "@web3icons/react/dynamic";

interface TokenIconProps {
  symbol: string;
  size?: number;
}

export default function TokenIcon({ symbol, size = 24 }: TokenIconProps) {
  const fallback = (
    <span
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-bold text-indigo-400"
    >
      {symbol.slice(0, 2)}
    </span>
  );

  return (
    <Web3TokenIcon
      symbol={symbol}
      size={size}
      variant="branded"
      className="shrink-0"
      fallback={fallback}
    />
  );
}
