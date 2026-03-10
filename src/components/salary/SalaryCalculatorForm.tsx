import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SalaryData } from "@/pages/SalaryCalculator";
import { Calculator, Building2, Clock } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface SalaryCalculatorFormProps {
  region: string;
  onCalculate: (data: SalaryData) => void;
}

export function SalaryCalculatorForm({ region, onCalculate }: SalaryCalculatorFormProps) {
  const [grossSalary, setGrossSalary] = useState<number>(60000);
  const [housingAllowance, setHousingAllowance] = useState<number>(0);
  const [yearsOfService, setYearsOfService] = useState<number>(0);

  const { currency } = useCurrency();
  const { isRTL, t } = useLanguage();

  const isGulfRegion = region === "uae" || region === "saudi";
  const isMonthlyInput = isGulfRegion;

  const getRegionName = () => {
    return t(`region.${region}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({
      grossSalary,
      region,
      housingAllowance: isGulfRegion ? housingAllowance : undefined,
      yearsOfService: isGulfRegion ? yearsOfService : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card-elevated p-6 md:p-8 space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Building2 className={`h-5 w-5 text-accent ${isRTL ? "icon-directional" : ""}`} />
          {isMonthlyInput ? t("salary.monthlySalary") : t("salary.grossSalary")} ({getRegionName()})
        </h3>
        <div>
          <Label htmlFor="grossSalary">
            {isMonthlyInput ? t("salary.monthlySalary") : t("salary.grossSalary")}
          </Label>
          <div className="mt-2 relative">
            <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
              {currency.symbol}
            </span>
            <Input
              id="grossSalary"
              type="number"
              min="0"
              value={grossSalary}
              onChange={(e) => setGrossSalary(parseFloat(e.target.value) || 0)}
              className={`h-12 ${isRTL ? "pr-14 text-right" : "pl-14"}`}
            />
          </div>
        </div>
      </div>

      {isGulfRegion && (
        <>
          <div>
            <Label htmlFor="housingAllowance">{t("salary.housingAllowance")}</Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currency.symbol}
              </span>
              <Input
                id="housingAllowance"
                type="number"
                min="0"
                value={housingAllowance}
                onChange={(e) => setHousingAllowance(parseFloat(e.target.value) || 0)}
                className={`h-12 ${isRTL ? "pr-14 text-right" : "pl-14"}`}
              />
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className={`h-5 w-5 text-accent ${isRTL ? "icon-directional" : ""}`} />
              {t("salary.result.gratuity")}
            </h3>
            <Label htmlFor="yearsOfService">{t("salary.yearsOfService")}</Label>
            <Input
              id="yearsOfService"
              type="number"
              min="0"
              max="50"
              value={yearsOfService}
              onChange={(e) => setYearsOfService(parseInt(e.target.value) || 0)}
              className={`mt-2 h-12 ${isRTL ? "text-right" : ""}`}
            />
            <p className="mt-2 text-sm text-muted-foreground">
              {region === "uae" 
                ? t("salary.gratuityNote.uae")
                : t("salary.gratuityNote.saudi")}
            </p>
          </div>
        </>
      )}

      <Button type="submit" className="btn-accent w-full h-12" size="lg">
        <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
        {t("salary.calculateBtn")}
      </Button>
    </form>
  );
}
