import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Calculator, Info, FileText, HelpCircle } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface MurabahaResult {
  principalCost: number;
  profitMarkup: number;
  totalPrice: number;
  monthlyInstallment: number;
  effectiveRate: number;
}

export function MurabahaCalculator() {
  const { currency } = useCurrency();
  const { isRTL, t } = useLanguage();
  
  const [principalCost, setPrincipalCost] = useState(100000);
  const [profitRate, setProfitRate] = useState(5); // Percentage markup
  const [tenureYears, setTenureYears] = useState(10);
  const [result, setResult] = useState<MurabahaResult | null>(null);

  const calculateMurabaha = () => {
    // Murabaha: Total Price = Principal Cost + Agreed Profit Markup
    const profitMarkup = principalCost * (profitRate / 100) * tenureYears;
    const totalPrice = principalCost + profitMarkup;
    const totalMonths = tenureYears * 12;
    const monthlyInstallment = totalPrice / totalMonths;
    const effectiveRate = (profitMarkup / principalCost / tenureYears) * 100;

    setResult({
      principalCost,
      profitMarkup,
      totalPrice,
      monthlyInstallment,
      effectiveRate,
    });
  };

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  // Generate payment schedule (flat payments)
  const generateSchedule = () => {
    if (!result) return [];
    const schedule = [];
    const monthlyPayment = result.monthlyInstallment;
    const totalMonths = tenureYears * 12;
    
    for (let i = 1; i <= Math.min(totalMonths, 12); i++) {
      schedule.push({
        month: i,
        payment: monthlyPayment,
        principal: result.principalCost / totalMonths,
        profit: result.profitMarkup / totalMonths,
        balance: result.totalPrice - (monthlyPayment * i),
      });
    }
    return schedule;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Calculator Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-elevated p-6 md:p-8"
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground flex items-center gap-2">
              {t("financing.murabaha.title")}
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="font-medium mb-1">{t("financing.murabaha.title")}</p>
                  <p className="text-sm">
                    {t("financing.murabaha.desc")}
                  </p>
                </TooltipContent>
              </Tooltip>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {t("financing.murabaha.tooltip")}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Principal Cost */}
          <div>
            <Label htmlFor="principal">{t("financing.murabaha.assetCost")}</Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currency.symbol}
              </span>
              <Input
                id="principal"
                type="number"
                min="0"
                value={principalCost}
                onChange={(e) => setPrincipalCost(parseFloat(e.target.value) || 0)}
                className={`h-12 ${isRTL ? "pr-14 text-right" : "pl-14"}`}
              />
            </div>
          </div>

          {/* Profit Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.murabaha.profitRate")}</Label>
              <span className="text-sm font-medium text-accent">{profitRate}%</span>
            </div>
            <Slider
              value={[profitRate]}
              onValueChange={(value) => setProfitRate(value[0])}
              min={1}
              max={15}
              step={0.5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              {t("financing.murabaha.profitRateNote")}
            </p>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.murabaha.tenure")}</Label>
              <span className="text-sm font-medium text-accent">{tenureYears} {t("common.years")}</span>
            </div>
            <Slider
              value={[tenureYears]}
              onValueChange={(value) => setTenureYears(value[0])}
              min={1}
              max={30}
              step={1}
              className="mt-2"
            />
          </div>

          <Button onClick={calculateMurabaha} className="btn-accent w-full h-12" size="lg">
            <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
            {t("financing.murabaha.calculate")}
          </Button>
        </div>
      </motion.div>

      {/* Results */}
      <div className="space-y-6">
        {result && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-elevated overflow-hidden"
            >
              <div className="bg-accent/10 p-6">
                <div className="text-sm font-medium text-accent">{t("financing.murabaha.monthlyPayment")}</div>
                <div className="mt-1 font-display text-3xl font-bold text-foreground">
                  {formatCurrency(result.monthlyInstallment)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("financing.murabaha.fixedFor")} {tenureYears * 12} {t("common.months")}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.murabaha.assetCost")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.principalCost)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.murabaha.profitAmount")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.profitMarkup)}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">{t("financing.murabaha.totalPrice")}</span>
                  <span className="font-display text-xl font-bold text-accent">
                    {formatCurrency(result.totalPrice)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Sharia Compliance Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-lg bg-success/5 border border-success/20 p-4"
            >
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-success mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">{t("financing.shariaCompliance")}</p>
                  <p className="text-sm text-muted-foreground">
                    <strong>{t("financing.murabaha")}:</strong> {t("financing.murabaha.shariaNote")}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Payment Schedule Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card-elevated p-6"
            >
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" />
                {t("financing.murabaha.schedule")} ({t("financing.murabaha.firstYear")})
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={`py-2 ${isRTL ? "text-right" : "text-left"} text-muted-foreground font-medium`}>{t("common.month")}</th>
                      <th className={`py-2 ${isRTL ? "text-left" : "text-right"} text-muted-foreground font-medium`}>{t("financing.payment")}</th>
                      <th className={`py-2 ${isRTL ? "text-left" : "text-right"} text-muted-foreground font-medium`}>{t("financing.principal")}</th>
                      <th className={`py-2 ${isRTL ? "text-left" : "text-right"} text-muted-foreground font-medium`}>{t("financing.profit")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generateSchedule().map((row) => (
                      <tr key={row.month} className="border-b border-border/50">
                        <td className="py-2 text-foreground">{row.month}</td>
                        <td className={`py-2 ${isRTL ? "text-left" : "text-right"} font-medium text-foreground`}>
                          {formatCurrency(row.payment)}
                        </td>
                        <td className={`py-2 ${isRTL ? "text-left" : "text-right"} text-muted-foreground`}>
                          {formatCurrency(row.principal)}
                        </td>
                        <td className={`py-2 ${isRTL ? "text-left" : "text-right"} text-muted-foreground`}>
                          {formatCurrency(row.profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                ✓ {t("financing.murabaha.flatPaymentNote")}
              </p>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
