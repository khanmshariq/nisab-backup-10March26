import { Skeleton } from "@/components/ui/skeleton";
import { CircleDollarSign, Info, AlertTriangle } from "lucide-react";
import { useCurrency, SUPPORTED_CURRENCIES } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface NisabDisplayProps {
  nisabStandard: "gold" | "silver";
  localPrices: { gold24k999: number | null; gold22k: number | null; gold18k: number | null; silver: number | null };
  currency: string;
}

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;

export function NisabDisplay({ nisabStandard, localPrices, currency }: NisabDisplayProps) {
  const { t } = useLanguage();
  const currencyData = SUPPORTED_CURRENCIES.find(c => c.code === currency);
  const symbol = currencyData?.symbol || "$";
  
  const hasPrices = localPrices.gold24k999 !== null && localPrices.silver !== null && 
                    localPrices.gold24k999 > 0 && localPrices.silver > 0;
  
  // Dynamic Nisab calculation using local prices (24kt-999 for gold nisab)
  const goldNisab = hasPrices ? GOLD_NISAB_GRAMS * (localPrices.gold24k999 || 0) : 0;
  const silverNisab = hasPrices ? SILVER_NISAB_GRAMS * (localPrices.silver || 0) : 0;
  
  const selectedNisab = nisabStandard === "gold" ? goldNisab : silverNisab;

  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
        <CircleDollarSign className="h-5 w-5 text-accent" />
        {t("zakat.nisabThreshold")}
      </h3>
      
      <div className="mt-4 space-y-4">
        {/* Selected Nisab */}
        <div className="rounded-lg bg-accent/10 p-4">
          <div className="text-sm font-medium text-accent capitalize">
            {nisabStandard === "gold" ? t("zakat.gold") : t("zakat.silver")} {t("zakat.standard")}
          </div>
          {!hasPrices ? (
            <div className="mt-2 flex items-center gap-2 text-amber-600 dark:text-amber-500">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">{t("price.enterPricesToSee")}</span>
            </div>
          ) : (
            <div className="mt-1 font-display text-2xl font-bold text-foreground">
              {symbol}{selectedNisab.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          )}
          <div className="mt-1 text-xs text-muted-foreground">
            {nisabStandard === "gold" ? `${GOLD_NISAB_GRAMS}g ${t("zakat.ofGold")}` : `${SILVER_NISAB_GRAMS}g ${t("zakat.ofSilver")}`}
          </div>
        </div>

        {/* Current Local Prices */}
        {hasPrices && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">
              {t("price.yourLocalPrices")}
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-yellow-500">{t("zakat.gold")} (24kt-999):</span>
              <span>{symbol}{localPrices.gold24k999?.toFixed(2)}/g</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t("zakat.silver")}:</span>
              <span>{symbol}{localPrices.silver?.toFixed(2)}/g</span>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="flex items-start gap-2 rounded-lg bg-muted p-3">
          <Info className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground">
            {t("price.nisabExplanation")}
          </p>
        </div>
      </div>
    </div>
  );
}
