import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Calculator, Info, HelpCircle } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface IjarahResult {
  assetValue: number;
  baseRent: number;
  serviceCharge: number;
  monthlyPayment: number;
  totalPayments: number;
  residualValue: number;
}

export function IjarahCalculator() {
  const { currency } = useCurrency();
  const { isRTL, t } = useLanguage();
  
  const [assetValue, setAssetValue] = useState(50000);
  const [rentalRate, setRentalRate] = useState(4); // Annual rate
  const [serviceRate, setServiceRate] = useState(0.5); // Monthly service %
  const [tenureYears, setTenureYears] = useState(5);
  const [residualPercent, setResidualPercent] = useState(10); // Buyout at end
  const [result, setResult] = useState<IjarahResult | null>(null);

  const calculateIjarah = () => {
    // Ijarah: Monthly Payment = Base Rent + Variable Service Charge
    const totalMonths = tenureYears * 12;
    const residualValue = assetValue * (residualPercent / 100);
    const financedAmount = assetValue - residualValue;
    
    // Base rent covers the depreciation of the asset over the lease term
    const baseRent = financedAmount / totalMonths;
    
    // Service charge is a variable component (maintenance, insurance, etc.)
    const serviceCharge = (assetValue * (serviceRate / 100));
    
    const monthlyPayment = baseRent + serviceCharge;
    const totalPayments = monthlyPayment * totalMonths;

    setResult({
      assetValue,
      baseRent,
      serviceCharge,
      monthlyPayment,
      totalPayments,
      residualValue,
    });
  };

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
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
              {t("financing.ijarah.title")}
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="font-medium mb-1">{t("financing.ijarah.title")}</p>
                  <p className="text-sm">
                    {t("financing.ijarah.desc")}
                  </p>
                </TooltipContent>
              </Tooltip>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {t("financing.ijarah.tooltip")}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Asset Value */}
          <div>
            <Label htmlFor="assetValue">{t("financing.ijarah.assetValue")}</Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currency.symbol}
              </span>
              <Input
                id="assetValue"
                type="number"
                min="0"
                value={assetValue}
                onChange={(e) => setAssetValue(parseFloat(e.target.value) || 0)}
                className={`h-12 ${isRTL ? "pr-14 text-right" : "pl-14"}`}
              />
            </div>
          </div>

          {/* Rental Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.ijarah.annualRentalRate")}</Label>
              <span className="text-sm font-medium text-accent">{rentalRate}%</span>
            </div>
            <Slider
              value={[rentalRate]}
              onValueChange={(value) => setRentalRate(value[0])}
              min={1}
              max={12}
              step={0.5}
              className="mt-2"
            />
          </div>

          {/* Service Charge */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.ijarah.serviceCharge")}</Label>
              <span className="text-sm font-medium text-accent">{serviceRate}%</span>
            </div>
            <Slider
              value={[serviceRate]}
              onValueChange={(value) => setServiceRate(value[0])}
              min={0}
              max={2}
              step={0.1}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              {t("financing.ijarah.serviceChargeNote")}
            </p>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.ijarah.leaseDuration")}</Label>
              <span className="text-sm font-medium text-accent">{tenureYears} {t("common.years")}</span>
            </div>
            <Slider
              value={[tenureYears]}
              onValueChange={(value) => setTenureYears(value[0])}
              min={1}
              max={10}
              step={1}
              className="mt-2"
            />
          </div>

          {/* Residual Value */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.ijarah.residualValue")}</Label>
              <span className="text-sm font-medium text-accent">{residualPercent}%</span>
            </div>
            <Slider
              value={[residualPercent]}
              onValueChange={(value) => setResidualPercent(value[0])}
              min={0}
              max={30}
              step={5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              {t("financing.ijarah.residualValueNote")}
            </p>
          </div>

          <Button onClick={calculateIjarah} className="btn-accent w-full h-12" size="lg">
            <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
            {t("financing.ijarah.calculate")}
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
                <div className="text-sm font-medium text-accent">{t("financing.ijarah.monthlyLeasePayment")}</div>
                <div className="mt-1 font-display text-3xl font-bold text-foreground">
                  {formatCurrency(result.monthlyPayment)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("financing.ijarah.for")} {tenureYears * 12} {t("common.months")}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.ijarah.assetValue")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.assetValue)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.ijarah.baseRent")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.baseRent)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.ijarah.serviceAmount")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.serviceCharge)}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.ijarah.totalCost")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.totalPayments)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">{t("financing.ijarah.finalBuyout")}</span>
                  <span className="font-display text-xl font-bold text-success">
                    {formatCurrency(result.residualValue)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Payment Breakdown Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-elevated p-6"
            >
              <h4 className="font-display font-semibold text-foreground mb-4">
                {t("financing.ijarah.paymentBreakdown")}
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{t("financing.ijarah.baseRent")}</span>
                    <span className="text-foreground">{((result.baseRent / result.monthlyPayment) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent rounded-full transition-all"
                      style={{ width: `${(result.baseRent / result.monthlyPayment) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{t("financing.ijarah.serviceAmount")}</span>
                    <span className="text-foreground">{((result.serviceCharge / result.monthlyPayment) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-success rounded-full transition-all"
                      style={{ width: `${(result.serviceCharge / result.monthlyPayment) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sharia Compliance Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-lg bg-success/5 border border-success/20 p-4"
            >
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-success mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">{t("financing.shariaCompliance")}</p>
                  <p className="text-sm text-muted-foreground">
                    <strong>{t("financing.ijarah")}:</strong> {t("financing.ijarah.shariaNote")}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
