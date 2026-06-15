import { useSellForm } from "@/app/hooks/useSellForm";
import RatesRefreshStatus from "@/components/RatesRefreshStatus";
import SellForm from "@/components/SellForm";
import SellSuccessOverlay from "@/components/SellSuccessOverlay";
import { SwapIcon } from "@/components/ui/icons";
import Title from "@/components/ui/Title";

export default function SellPage() {
  const { successData, isAnimIn, dismissAnimation, ...formProps } =
    useSellForm();

  return (
    <div className="mx-auto max-w-2xl">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <Title>
            <SwapIcon className="size-4" /> Sell Tokens
          </Title>
          <RatesRefreshStatus />
        </div>
        <SellForm {...formProps} />

        {successData && (
          <SellSuccessOverlay
            data={successData}
            isAnimIn={isAnimIn}
            onDismiss={dismissAnimation}
          />
        )}
      </section>
    </div>
  );
}
