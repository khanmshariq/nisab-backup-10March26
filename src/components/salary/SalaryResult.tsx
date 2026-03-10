import { SalaryResult as SalaryResultType } from "@/pages/SalaryCalculator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { HelpCircle, Save, Download } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSavedCalculations } from "@/hooks/useSavedCalculations";
import { toast } from "sonner";
import { generatePrintableContent, formatPdfRow, formatPdfSection } from "@/utils/pdfExport";

interface SalaryResultProps {
  result: SalaryResultType;
  region: string;
}

export function SalaryResult({ result, region }: SalaryResultProps) {
  const isGulfRegion = region === "uae" || region === "saudi";
  const { currency } = useCurrency();
  const { t, isRTL } = useLanguage();
  const { saveCalculation } = useSavedCalculations();

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  const getDeductionLabel = () => {
    switch (region) {
      case "usa": return t("salary.result.fica");
      case "uk": return t("salary.result.nationalInsurance");
      case "canada": return t("salary.result.cpp");
      case "australia": return t("salary.result.medicare");
      default: return t("salary.result.socialContributions");
    }
  };

  const handleSave = () => {
    saveCalculation({
      type: "salary",
      currencyCode: currency.code,
      data: {
        basicSalary: result.grossSalary,
        housingAllowance: 0,
        transportAllowance: 0,
        otherAllowances: 0,
        deductions: result.tax + result.nationalInsurance,
      },
      result: {
        grossSalary: result.grossSalary,
        netSalary: result.netPay,
      },
    });
    toast.success(t("dashboard.calculationSaved"));
  };

  const handleDownloadPdf = () => {
    let rows = formatPdfRow(t("salary.result.grossSalary"), formatCurrency(result.grossSalary));
    
    if (!isGulfRegion) {
      rows += formatPdfRow(t("salary.result.tax"), `-${formatCurrency(result.tax)}`);
      if (result.nationalInsurance > 0) {
        rows += formatPdfRow(getDeductionLabel(), `-${formatCurrency(result.nationalInsurance)}`);
      }
    }
    
    rows += formatPdfRow(t("salary.result.netPay"), formatCurrency(result.netPay), true);
    
    if (isGulfRegion && result.gratuity && result.gratuity > 0) {
      rows += formatPdfRow(t("salary.result.gratuity"), formatCurrency(result.gratuity));
    }
    
    rows += formatPdfRow(t("salary.result.zakatableSavings"), `${formatCurrency(result.zakatableSavings)}/${t("common.month").toLowerCase()}`);
    
    const content = formatPdfSection(result.regionLabel || t("salary.result.netPay"), rows);
    
    generatePrintableContent(
      t("salary.title"),
      content,
      currency.code
    );
  };

  return (
    <div className="card-elevated overflow-hidden">
      {/* Header */}
      <div className="bg-accent/10 p-6">
        <div className="text-sm font-medium text-accent">{result.regionLabel}</div>
        <div className="mt-1 font-display text-3xl font-bold text-foreground">
          {formatCurrency(result.netPay)}
        </div>
        <div className="text-sm text-muted-foreground">
          {isGulfRegion ? t("salary.result.totalMonthlyPackage") : t("salary.result.annualNetPay")}
        </div>
      </div>

      {/* Breakdown */}
      <div className="p-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {isGulfRegion ? t("salary.result.basicPlusHousing") : t("salary.result.grossSalary")}
          </span>
          <span className="font-medium text-foreground">{formatCurrency(result.grossSalary)}</span>
        </div>

        {!isGulfRegion && (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t("salary.result.tax")}</span>
              <span className="font-medium text-destructive">-{formatCurrency(result.tax)}</span>
            </div>
            {result.nationalInsurance > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{getDeductionLabel()}</span>
                <span className="font-medium text-destructive">-{formatCurrency(result.nationalInsurance)}</span>
              </div>
            )}
          </>
        )}

        <div className="h-px bg-border" />

        <div className="flex justify-between">
          <span className="font-medium text-foreground">{t("salary.result.netPay")}</span>
          <span className="font-display text-xl font-bold text-accent">
            {formatCurrency(result.netPay)}
          </span>
        </div>

        {/* Gratuity for Gulf */}
        {isGulfRegion && result.gratuity !== undefined && result.gratuity > 0 && (
          <>
            <div className="h-px bg-border" />
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                {region === "uae" ? t("salary.result.gratuityUae") : t("salary.result.gratuity")}
              </span>
              <span className="font-medium text-success">
                {formatCurrency(result.gratuity)}
              </span>
            </div>
          </>
        )}

        <div className="h-px bg-border" />

        {/* Zakatable Savings */}
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground flex items-center gap-1">
            {t("salary.result.zakatableSavings")}
            <Tooltip>
              <TooltipTrigger>
                <HelpCircle className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>
                  {t("salary.result.zakatableTooltip")}
                </p>
              </TooltipContent>
            </Tooltip>
          </span>
          <span className="font-medium text-foreground">
            {formatCurrency(result.zakatableSavings)}/{t("common.month").toLowerCase()}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="border-t border-border p-6 space-y-3">
        <Button variant="outline" className="w-full" size="lg" onClick={handleSave}>
          <Save className={`h-4 w-4 ${isRTL ? "ms-2" : "mr-2"}`} />
          {t("dashboard.saveCalculation")}
        </Button>
        <Button variant="outline" className="w-full" size="lg" onClick={handleDownloadPdf}>
          <Download className={`h-4 w-4 ${isRTL ? "ms-2" : "mr-2"}`} />
          {t("common.exportPdf")}
        </Button>
      </div>
    </div>
  );
}
