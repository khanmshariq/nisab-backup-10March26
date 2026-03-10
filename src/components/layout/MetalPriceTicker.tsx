import { Calculator } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMetalPriceOverrides } from "@/hooks/useMetalPriceOverrides";
import { useCurrency } from "@/contexts/CurrencyContext";
import { Link } from "react-router-dom";

export function MetalPriceTicker() {
  const { t, isRTL } = useLanguage();
  const { overrides } = useMetalPriceOverrides();
  const { currency } = useCurrency();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(isRTL ? "ar-SA" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const hasGoldPrice = overrides.gold !== null;
  const hasSilverPrice = overrides.silver !== null;

  return (
    <div className="bg-slate-900 text-slate-50 py-1.5 overflow-hidden" role="status" aria-label="Metal price ticker">
      <div className="container flex items-center justify-center gap-6 text-xs sm:text-sm">
        {/* Gold Price */}
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 font-medium">
            {t("ticker.gold")}
          </span>
          {hasGoldPrice ? (
            <>
              <span className="font-semibold tabular-nums">
                {currency.symbol}{formatPrice(overrides.gold!)}/g
              </span>
              <span className="text-[10px] px-1 py-0.5 rounded bg-accent/30 text-accent">
                {t("price.local")}
              </span>
            </>
          ) : (
            <Link 
              to="/zakat" 
              className="text-yellow-400 hover:text-yellow-300 underline underline-offset-2 text-xs"
            >
              {t("ticker.enterPrice")}
            </Link>
          )}
        </div>

        <div className="h-4 w-px bg-slate-700" />

        {/* Silver Price */}
        <div className="flex items-center gap-2">
          <span className="text-slate-300 font-medium">
            {t("ticker.silver")}
          </span>
          {hasSilverPrice ? (
            <>
              <span className="font-semibold tabular-nums">
                {currency.symbol}{formatPrice(overrides.silver!)}/g
              </span>
              <span className="text-[10px] px-1 py-0.5 rounded bg-accent/30 text-accent">
                {t("price.local")}
              </span>
            </>
          ) : (
            <Link 
              to="/zakat" 
              className="text-slate-400 hover:text-slate-300 underline underline-offset-2 text-xs"
            >
              {t("ticker.enterPrice")}
            </Link>
          )}
        </div>

        <div className="hidden sm:block h-4 w-px bg-slate-700" />

        {/* Manual Prices indicator */}
        <div className="hidden sm:flex items-center gap-1.5">
          <Calculator className="h-3 w-3 text-slate-400" />
          <span className="text-slate-400 text-xs">{t("ticker.manualEntry")}</span>
        </div>
      </div>
    </div>
  );
}
