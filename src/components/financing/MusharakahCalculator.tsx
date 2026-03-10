import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Calculator, Info, HelpCircle, TrendingUp } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts";

interface MusharakahResult {
  propertyValue: number;
  customerEquity: number;
  bankEquity: number;
  monthlyRent: number;
  monthlyEquityPurchase: number;
  totalMonthlyPayment: number;
  schedule: ScheduleItem[];
}

interface ScheduleItem {
  year: number;
  rent: number;
  equityPurchase: number;
  totalPayment: number;
  customerOwnership: number;
  bankOwnership: number;
}

export function MusharakahCalculator() {
  const { currency } = useCurrency();
  const { isRTL, t } = useLanguage();
  
  const [propertyValue, setPropertyValue] = useState(300000);
  const [downPayment, setDownPayment] = useState(20); // Customer's initial equity %
  const [rentalRate, setRentalRate] = useState(4); // Annual rental rate on bank's share
  const [tenureYears, setTenureYears] = useState(15);
  const [result, setResult] = useState<MusharakahResult | null>(null);

  const calculateMusharakah = () => {
    // Musharakah: Total Monthly Payment = Rent (on Bank's share) + Equity Purchase
    const customerEquity = propertyValue * (downPayment / 100);
    const bankEquity = propertyValue - customerEquity;
    const totalMonths = tenureYears * 12;
    
    // Monthly equity purchase to buy out bank's share
    const monthlyEquityPurchase = bankEquity / totalMonths;
    
    // Generate yearly schedule showing decreasing rent
    const schedule: ScheduleItem[] = [];
    let remainingBankEquity = bankEquity;
    
    for (let year = 1; year <= tenureYears; year++) {
      // Rent is calculated on the bank's remaining share
      const yearlyRent = remainingBankEquity * (rentalRate / 100);
      const monthlyRent = yearlyRent / 12;
      
      // Customer buys equity each month
      const yearlyEquityPurchase = monthlyEquityPurchase * 12;
      remainingBankEquity -= yearlyEquityPurchase;
      
      const customerOwnership = ((customerEquity + (yearlyEquityPurchase * year)) / propertyValue) * 100;
      const bankOwnership = 100 - customerOwnership;
      
      schedule.push({
        year,
        rent: monthlyRent,
        equityPurchase: monthlyEquityPurchase,
        totalPayment: monthlyRent + monthlyEquityPurchase,
        customerOwnership: Math.min(customerOwnership, 100),
        bankOwnership: Math.max(bankOwnership, 0),
      });
    }
    
    // Initial monthly rent (on full bank equity)
    const initialMonthlyRent = (bankEquity * (rentalRate / 100)) / 12;

    setResult({
      propertyValue,
      customerEquity,
      bankEquity,
      monthlyRent: initialMonthlyRent,
      monthlyEquityPurchase,
      totalMonthlyPayment: initialMonthlyRent + monthlyEquityPurchase,
      schedule,
    });
  };

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  // Chart data for stacked bar visualization
  const chartData = useMemo(() => {
    if (!result) return [];
    return result.schedule.map((item) => ({
      year: `${t("common.year").charAt(0)}${item.year}`,
      [t("financing.musharakah.rentPortion")]: Math.round(item.rent),
      [t("financing.musharakah.equityPortion")]: Math.round(item.equityPurchase),
      Ownership: Math.round(item.customerOwnership),
    }));
  }, [result, t]);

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
              {t("financing.musharakah.title")}
              <Tooltip>
                <TooltipTrigger>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="font-medium mb-1">{t("financing.musharakah.title")}</p>
                  <p className="text-sm">
                    {t("financing.musharakah.desc")}
                  </p>
                </TooltipContent>
              </Tooltip>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {t("financing.musharakah.tooltip")}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Property Value */}
          <div>
            <Label htmlFor="propertyValue">{t("financing.musharakah.propertyValue")}</Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currency.symbol}
              </span>
              <Input
                id="propertyValue"
                type="number"
                min="0"
                value={propertyValue}
                onChange={(e) => setPropertyValue(parseFloat(e.target.value) || 0)}
                className={`h-12 ${isRTL ? "pr-14 text-right" : "pl-14"}`}
              />
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.musharakah.downPayment")}</Label>
              <span className="text-sm font-medium text-accent">{downPayment}%</span>
            </div>
            <Slider
              value={[downPayment]}
              onValueChange={(value) => setDownPayment(value[0])}
              min={5}
              max={50}
              step={5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              {t("financing.musharakah.ownershipStartsAt")} {downPayment}% ({formatCurrency(propertyValue * downPayment / 100)})
            </p>
          </div>

          {/* Rental Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.musharakah.rentRate")}</Label>
              <span className="text-sm font-medium text-accent">{rentalRate}%</span>
            </div>
            <Slider
              value={[rentalRate]}
              onValueChange={(value) => setRentalRate(value[0])}
              min={1}
              max={10}
              step={0.5}
              className="mt-2"
            />
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.musharakah.term")}</Label>
              <span className="text-sm font-medium text-accent">{tenureYears} {t("common.years")}</span>
            </div>
            <Slider
              value={[tenureYears]}
              onValueChange={(value) => setTenureYears(value[0])}
              min={5}
              max={30}
              step={1}
              className="mt-2"
            />
          </div>

          <Button onClick={calculateMusharakah} className="btn-accent w-full h-12" size="lg">
            <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
            {t("financing.musharakah.calculate")}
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
                <div className="text-sm font-medium text-accent">{t("financing.musharakah.initialMonthlyPayment")}</div>
                <div className="mt-1 font-display text-3xl font-bold text-foreground">
                  {formatCurrency(result.totalMonthlyPayment)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t("financing.musharakah.decreasesAsOwnershipGrows")}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.musharakah.propertyValue")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.propertyValue)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.musharakah.yourShare")}</span>
                  <span className="font-medium text-success">{formatCurrency(result.customerEquity)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.musharakah.bankShare")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.bankEquity)}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.musharakah.monthlyRentYear1")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.monthlyRent)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.musharakah.equityPortion")}</span>
                  <span className="font-medium text-success">{formatCurrency(result.monthlyEquityPurchase)}</span>
                </div>
              </div>
            </motion.div>

            {/* Stacked Bar Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-elevated p-6"
            >
              <h4 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                {t("financing.musharakah.chartTitle")}
              </h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                    <RechartsTooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number, name: string) => [
                        `${currency.symbol}${value.toLocaleString()}`,
                        name
                      ]}
                    />
                    <Legend />
                    <Bar dataKey={t("financing.musharakah.rentPortion")} stackId="a" fill="hsl(var(--muted-foreground))" radius={[0, 0, 0, 0]} />
                    <Bar dataKey={t("financing.musharakah.equityPortion")} stackId="a" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 text-xs text-muted-foreground text-center">
                {t("financing.musharakah.chartNote")}
              </p>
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
                    <strong>{t("financing.musharakah")}:</strong> {t("financing.musharakah.shariaNote")}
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
