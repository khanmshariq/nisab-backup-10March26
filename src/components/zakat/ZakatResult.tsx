import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, X, Download, Heart, Save } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSavedCalculations } from "@/hooks/useSavedCalculations";
import { toast } from "sonner";
import { generatePrintableContent, formatPdfRow, formatPdfSection } from "@/utils/pdfExport";

interface ZakatResultProps {
  result: {
    totalAssets: number;
    netAssets: number;
    nisabThreshold: number;
    zakatDue: number;
    isEligible: boolean;
  };
  inputData?: {
    nisabStandard: "gold" | "silver";
    assets: {
      cash: number;
      bankBalance: number;
      gold24k999: number;
      gold24k995: number;
      gold22k: number;
      gold18k: number;
      silver999: number;
      silverJewellery: number;
      stocks: number;
      mutualFunds: number;
      crypto: number;
      businessGoods: number;
    };
    liabilities: number;
  };
  localPrices?: {
    gold24k999: number | null;
    gold24k995: number | null;
    gold22k: number | null;
    gold18k: number | null;
    silver: number | null;
  };
}

export function ZakatResult({ result, inputData, localPrices }: ZakatResultProps) {
  const { currency } = useCurrency();
  const { t } = useLanguage();
  const { saveCalculation } = useSavedCalculations();

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatGrams = (grams: number) => {
    return `${grams.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}g`;
  };

  const handleSave = () => {
    if (inputData) {
      saveCalculation({
        type: "zakat",
        currencyCode: currency.code,
        data: inputData,
        result,
      });
      toast.success(t("dashboard.calculationSaved"));
    }
  };

  const handleDownloadPdf = () => {
    let content = "";

    // Detailed inputs section
    if (inputData && localPrices) {
      const assets = inputData.assets;

      // Market Prices Used
      const priceRows =
        formatPdfRow(t("price.gold24k999PerGram"), formatCurrency(localPrices.gold24k999 ?? 0)) +
        formatPdfRow(t("price.gold24k995PerGram"), formatCurrency(localPrices.gold24k995 ?? 0)) +
        formatPdfRow(t("price.gold22kPerGram"), formatCurrency(localPrices.gold22k ?? 0)) +
        formatPdfRow(t("price.gold18kPerGram"), formatCurrency(localPrices.gold18k ?? 0)) +
        formatPdfRow(t("price.silverPerGram"), formatCurrency(localPrices.silver ?? 0));
      content += formatPdfSection("Market Prices Used", priceRows);

      // Cash & Bank
      const cashRows =
        formatPdfRow(t("zakat.cash"), formatCurrency(assets.cash)) +
        formatPdfRow(t("zakat.bankBalance"), formatCurrency(assets.bankBalance));
      content += formatPdfSection("Cash & Bank", cashRows);

      // Gold Assets
      const gold24k999Value = assets.gold24k999 * (localPrices.gold24k999 ?? 0);
      const gold24k995Value = assets.gold24k995 * (localPrices.gold24k995 ?? 0);
      const gold22kValue = assets.gold22k * (localPrices.gold22k ?? 0);
      const gold18kValue = assets.gold18k * (localPrices.gold18k ?? 0);
      const totalGoldValue = gold24k999Value + gold24k995Value + gold22kValue + gold18kValue;

      const goldRows =
        formatPdfRow(`${t("zakat.gold24k999")} (${formatGrams(assets.gold24k999)} × ${formatCurrency(localPrices.gold24k999 ?? 0)})`, formatCurrency(gold24k999Value)) +
        formatPdfRow(`${t("zakat.gold24k995")} (${formatGrams(assets.gold24k995)} × ${formatCurrency(localPrices.gold24k995 ?? 0)})`, formatCurrency(gold24k995Value)) +
        formatPdfRow(`${t("zakat.gold22k")} (${formatGrams(assets.gold22k)} × ${formatCurrency(localPrices.gold22k ?? 0)})`, formatCurrency(gold22kValue)) +
        formatPdfRow(`${t("zakat.gold18k")} (${formatGrams(assets.gold18k)} × ${formatCurrency(localPrices.gold18k ?? 0)})`, formatCurrency(gold18kValue)) +
        formatPdfRow("Total Gold Value", formatCurrency(totalGoldValue), true);
      content += formatPdfSection("Gold Assets", goldRows);

      // Silver Assets
      const silver999Value = assets.silver999 * (localPrices.silver ?? 0);
      const silverJewelleryValue = assets.silverJewellery * (localPrices.silver ?? 0);
      const totalSilverValue = silver999Value + silverJewelleryValue;

      const silverRows =
        formatPdfRow(`${t("zakat.silver999")} (${formatGrams(assets.silver999)} × ${formatCurrency(localPrices.silver ?? 0)})`, formatCurrency(silver999Value)) +
        formatPdfRow(`${t("zakat.silverJewellery")} (${formatGrams(assets.silverJewellery)} × ${formatCurrency(localPrices.silver ?? 0)})`, formatCurrency(silverJewelleryValue)) +
        formatPdfRow("Total Silver Value", formatCurrency(totalSilverValue), true);
      content += formatPdfSection("Silver Assets", silverRows);

      // Investments & Business
      const investRows =
        formatPdfRow(t("zakat.stocks"), formatCurrency(assets.stocks)) +
        formatPdfRow(t("zakat.mutualFunds"), formatCurrency(assets.mutualFunds)) +
        formatPdfRow(t("zakat.crypto"), formatCurrency(assets.crypto)) +
        formatPdfRow(t("zakat.businessGoods"), formatCurrency(assets.businessGoods));
      content += formatPdfSection("Investments & Business", investRows);

      // Liabilities
      const liabRows = formatPdfRow(t("zakat.liabilities"), formatCurrency(inputData.liabilities));
      content += formatPdfSection("Liabilities", liabRows);

      // Nisab Standard
      content += formatPdfSection("Nisab Standard", formatPdfRow("Standard Used", inputData.nisabStandard === "gold" ? "Gold" : "Silver"));
    }

    // Summary section
    content += formatPdfSection(
      t("zakat.result.title"),
      formatPdfRow(t("zakat.totalAssets"), formatCurrency(result.totalAssets)) +
      formatPdfRow(t("zakat.lessLiabilities"), `-${formatCurrency(result.totalAssets - result.netAssets)}`) +
      formatPdfRow(t("zakat.netAssets"), formatCurrency(result.netAssets)) +
      formatPdfRow(t("zakat.nisabThreshold"), formatCurrency(result.nisabThreshold)) +
      formatPdfRow(t("zakat.zakatRate"), formatCurrency(result.zakatDue), true)
    );
    
    generatePrintableContent(
      result.isEligible ? t("zakat.isDue") : t("zakat.notDue"),
      content,
      currency.code
    );
  };

  return (
    <div className="card-elevated overflow-hidden">
      {/* Header */}
      <div className={`p-6 ${result.isEligible ? 'bg-accent/10' : 'bg-muted'}`}>
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full ${result.isEligible ? 'bg-accent text-accent-foreground' : 'bg-muted-foreground/20 text-muted-foreground'}`}>
            {result.isEligible ? <Check className="h-6 w-6" /> : <X className="h-6 w-6" />}
          </div>
          <div>
            <div className="text-sm font-medium text-muted-foreground">
              {result.isEligible ? t("zakat.isDue") : t("zakat.notDue")}
            </div>
            <div className="font-display text-2xl font-bold text-foreground">
              {formatCurrency(result.zakatDue)}
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t("zakat.totalAssets")}</span>
          <span className="font-medium text-foreground">{formatCurrency(result.totalAssets)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t("zakat.lessLiabilities")}</span>
          <span className="font-medium text-foreground">
            -{formatCurrency(result.totalAssets - result.netAssets)}
          </span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t("zakat.netAssets")}</span>
          <span className="font-medium text-foreground">{formatCurrency(result.netAssets)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{t("zakat.nisabThreshold")}</span>
          <span className="font-medium text-foreground">{formatCurrency(result.nisabThreshold)}</span>
        </div>
        <div className="h-px bg-border" />
        <div className="flex justify-between">
          <span className="font-medium text-foreground">{t("zakat.zakatRate")}</span>
          <span className="font-display text-lg font-bold text-accent">
            {formatCurrency(result.zakatDue)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-border p-6 space-y-3">
        {inputData && (
          <Button variant="outline" className="w-full" size="lg" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            {t("dashboard.saveCalculation")}
          </Button>
        )}
        {result.isEligible && (
          <>
            <Button variant="outline" className="w-full" size="lg" onClick={handleDownloadPdf}>
              <Download className="mr-2 h-4 w-4" />
              {t("common.exportPdf")}
            </Button>
            <Button className="w-full bg-success hover:bg-success/90" size="lg">
              <Heart className="mr-2 h-4 w-4" />
              {t("zakat.payZakat")}
            </Button>
          </>
        )}
        {!result.isEligible && (
          <Button variant="outline" className="w-full" size="lg" onClick={handleDownloadPdf}>
            <Download className="mr-2 h-4 w-4" />
            {t("common.exportPdf")}
          </Button>
        )}
      </div>
    </div>
  );
}
