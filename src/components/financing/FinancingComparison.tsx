import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Calculator, Scale, ArrowRight, Check, X, Download } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts";
import { generatePrintableContent, formatPdfRow, formatPdfSection } from "@/utils/pdfExport";

interface ComparisonResult {
  murabaha: {
    monthlyPayment: number;
    totalCost: number;
    totalProfit: number;
  };
  musharakah: {
    initialPayment: number;
    finalPayment: number;
    averagePayment: number;
    totalCost: number;
    totalRent: number;
  };
  savings: number;
  recommendation: "murabaha" | "musharakah";
}

export function FinancingComparison() {
  const { currency } = useCurrency();
  const { isRTL, t } = useLanguage();
  
  const [propertyValue, setPropertyValue] = useState(300000);
  const [downPayment, setDownPayment] = useState(20);
  const [tenureYears, setTenureYears] = useState(15);
  const [murabahaRate, setMurabahaRate] = useState(5);
  const [musharakahRate, setMusharakahRate] = useState(4);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [showMusharakah, setShowMusharakah] = useState(true);

  const calculateComparison = () => {
    const financedAmount = propertyValue * (1 - downPayment / 100);
    const totalMonths = tenureYears * 12;

    // Murabaha calculation
    const murabahaProfit = financedAmount * (murabahaRate / 100) * tenureYears;
    const murabahaTotalPrice = financedAmount + murabahaProfit;
    const murabahaMonthly = murabahaTotalPrice / totalMonths;

    // Musharakah calculation
    const monthlyEquityPurchase = financedAmount / totalMonths;
    let totalMusharakahRent = 0;
    let remainingBankEquity = financedAmount;
    
    const musharakahSchedule: { year: number; payment: number }[] = [];
    
    for (let year = 1; year <= tenureYears; year++) {
      const yearlyRent = remainingBankEquity * (musharakahRate / 100);
      totalMusharakahRent += yearlyRent;
      
      const monthlyRent = yearlyRent / 12;
      const monthlyPayment = monthlyRent + monthlyEquityPurchase;
      
      musharakahSchedule.push({ year, payment: monthlyPayment });
      remainingBankEquity -= monthlyEquityPurchase * 12;
    }

    const musharakahInitialPayment = musharakahSchedule[0]?.payment || 0;
    const musharakahFinalPayment = musharakahSchedule[musharakahSchedule.length - 1]?.payment || 0;
    const musharakahTotalCost = financedAmount + totalMusharakahRent;
    const musharakahAveragePayment = musharakahTotalCost / totalMonths;

    const savings = murabahaTotalPrice - musharakahTotalCost;

    setResult({
      murabaha: {
        monthlyPayment: murabahaMonthly,
        totalCost: murabahaTotalPrice,
        totalProfit: murabahaProfit,
      },
      musharakah: {
        initialPayment: musharakahInitialPayment,
        finalPayment: musharakahFinalPayment,
        averagePayment: musharakahAveragePayment,
        totalCost: musharakahTotalCost,
        totalRent: totalMusharakahRent,
      },
      savings: Math.abs(savings),
      recommendation: savings > 0 ? "musharakah" : "murabaha",
    });
  };

  const formatCurrency = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  const handleDownloadPdf = () => {
    if (!result) return;
    
    const murabahaSection = formatPdfSection(
      t("financing.murabaha"),
      formatPdfRow(t("financing.compare.monthlyPayment"), formatCurrency(result.murabaha.monthlyPayment)) +
      formatPdfRow(t("financing.compare.totalProfit"), formatCurrency(result.murabaha.totalProfit)) +
      formatPdfRow(t("financing.compare.totalCost"), formatCurrency(result.murabaha.totalCost), true)
    );
    
    const musharakahSection = formatPdfSection(
      t("financing.musharakah"),
      formatPdfRow(t("financing.compare.monthlyRange"), `${formatCurrency(result.musharakah.finalPayment)} - ${formatCurrency(result.musharakah.initialPayment)}`) +
      formatPdfRow(t("financing.compare.totalRentPaid"), formatCurrency(result.musharakah.totalRent)) +
      formatPdfRow(t("financing.compare.totalCost"), formatCurrency(result.musharakah.totalCost), true)
    );
    
    const summarySection = formatPdfSection(
      t("financing.compare.ourRecommendation"),
      formatPdfRow(t("financing.compare.ourRecommendation"), result.recommendation === "musharakah" ? t("financing.musharakah") : t("financing.murabaha")) +
      formatPdfRow(t("financing.compare.potentialSavingsWith") + " " + (result.recommendation === "musharakah" ? t("financing.musharakah") : t("financing.murabaha")), formatCurrency(result.savings), true)
    );
    
    generatePrintableContent(
      t("financing.compare.title"),
      murabahaSection + musharakahSection + summarySection,
      currency.code
    );
  };

  // Chart data for comparison
  const chartData = useMemo(() => {
    if (!result) return [];
    const financedAmount = propertyValue * (1 - downPayment / 100);
    const totalMonths = tenureYears * 12;
    const monthlyEquityPurchase = financedAmount / totalMonths;
    
    const data = [];
    let remainingBankEquity = financedAmount;
    
    for (let year = 1; year <= tenureYears; year++) {
      const monthlyRent = (remainingBankEquity * (musharakahRate / 100)) / 12;
      const musharakahPayment = monthlyRent + monthlyEquityPurchase;
      
      data.push({
        year: `Year ${year}`,
        Murabaha: Math.round(result.murabaha.monthlyPayment),
        Musharakah: Math.round(musharakahPayment),
      });
      
      remainingBankEquity -= monthlyEquityPurchase * 12;
    }
    
    return data;
  }, [result, propertyValue, downPayment, tenureYears, musharakahRate]);

  return (
    <div className="space-y-8">
      {/* Input Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-elevated p-6 md:p-8"
      >
        <h3 className="font-display text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
          <Scale className="h-5 w-5 text-accent" />
          {t("financing.compare.murabaha_vs_musharakah")}
        </h3>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Property Value */}
          <div>
            <Label htmlFor="comparePropertyValue">{t("financing.compare.property")}</Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground text-sm`}>
                {currency.symbol}
              </span>
              <Input
                id="comparePropertyValue"
                type="number"
                min="0"
                value={propertyValue}
                onChange={(e) => setPropertyValue(parseFloat(e.target.value) || 0)}
                className={`h-12 ${isRTL ? "pr-12 text-right" : "pl-12"}`}
              />
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.compare.downPayment")}</Label>
              <span className="text-sm font-medium text-accent">{downPayment}%</span>
            </div>
            <Slider
              value={[downPayment]}
              onValueChange={(value) => setDownPayment(value[0])}
              min={5}
              max={50}
              step={5}
              className="mt-4"
            />
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>{t("financing.compare.tenure")}</Label>
              <span className="text-sm font-medium text-accent">{tenureYears} {t("common.years")}</span>
            </div>
            <Slider
              value={[tenureYears]}
              onValueChange={(value) => setTenureYears(value[0])}
              min={5}
              max={30}
              step={1}
              className="mt-4"
            />
          </div>

          {/* Rates */}
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <Label className="text-xs">{t("financing.compare.murabahaRate")}</Label>
                <span className="text-xs font-medium text-accent">{murabahaRate}%</span>
              </div>
              <Slider
                value={[murabahaRate]}
                onValueChange={(value) => setMurabahaRate(value[0])}
                min={1}
                max={10}
                step={0.5}
                className="mt-1"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label className="text-xs">{t("financing.compare.musharakahRate")}</Label>
                <span className="text-xs font-medium text-accent">{musharakahRate}%</span>
              </div>
              <Slider
                value={[musharakahRate]}
                onValueChange={(value) => setMusharakahRate(value[0])}
                min={1}
                max={10}
                step={0.5}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        <Button onClick={calculateComparison} className="btn-accent w-full h-12 mt-6" size="lg">
          <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
          {t("financing.compare.calculate")}
        </Button>
      </motion.div>

      {result && (
        <>
          {/* Comparison Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Murabaha Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`card-elevated overflow-hidden ${result.recommendation === "murabaha" ? "ring-2 ring-accent" : ""}`}
            >
              <div className="bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-semibold text-foreground">{t("financing.murabaha")}</h4>
                  {result.recommendation === "murabaha" && (
                    <span className="text-xs font-medium bg-accent text-accent-foreground px-2 py-1 rounded-full">
                      {t("financing.compare.recommended")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{t("financing.compare.fixedCostPlus")}</p>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">{t("financing.compare.monthlyPayment")}</div>
                  <div className="font-display text-2xl font-bold text-foreground">
                    {formatCurrency(result.murabaha.monthlyPayment)}
                  </div>
                  <div className="text-xs text-muted-foreground">{t("financing.compare.sameEveryMonth")}</div>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.compare.totalProfit")}</span>
                  <span className="text-foreground">{formatCurrency(result.murabaha.totalProfit)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.compare.totalCost")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.murabaha.totalCost)}</span>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" /> {t("financing.compare.fixedPayments")}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" /> {t("financing.compare.simpleStructure")}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <X className="h-4 w-4 text-destructive" /> {t("financing.compare.noDecreasingRent")}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Musharakah Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`card-elevated overflow-hidden ${result.recommendation === "musharakah" ? "ring-2 ring-accent" : ""}`}
            >
              <div className="bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-semibold text-foreground">{t("financing.musharakah")}</h4>
                  {result.recommendation === "musharakah" && (
                    <span className="text-xs font-medium bg-accent text-accent-foreground px-2 py-1 rounded-full">
                      {t("financing.compare.recommended")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{t("financing.compare.diminishingPartnership")}</p>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">{t("financing.compare.monthlyRange")}</div>
                  <div className="font-display text-2xl font-bold text-foreground">
                    {formatCurrency(result.musharakah.finalPayment)} - {formatCurrency(result.musharakah.initialPayment)}
                  </div>
                  <div className="text-xs text-muted-foreground">{t("financing.compare.decreasesOverTime")}</div>
                </div>
                <div className="h-px bg-border" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.compare.totalRentPaid")}</span>
                  <span className="text-foreground">{formatCurrency(result.musharakah.totalRent)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("financing.compare.totalCost")}</span>
                  <span className="font-medium text-foreground">{formatCurrency(result.musharakah.totalCost)}</span>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" /> {t("financing.compare.decreasingRent")}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" /> {t("financing.compare.riskSharing")}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" /> {t("financing.compare.growingEquity")}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Savings Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-elevated p-6 bg-accent/5 border-accent/20"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <p className="text-sm text-muted-foreground">
                  {t("financing.compare.potentialSavingsWith")} {result.recommendation === "musharakah" ? t("financing.musharakah") : t("financing.murabaha")}
                </p>
                <p className="font-display text-3xl font-bold text-success">{formatCurrency(result.savings)}</p>
              </div>
              <ArrowRight className={`h-8 w-8 text-accent hidden md:block ${isRTL ? "rotate-180" : ""}`} />
              <div className="text-center md:text-right">
                <p className="text-sm text-muted-foreground">{t("financing.compare.ourRecommendation")}</p>
                <p className="font-display text-xl font-semibold text-foreground">
                  {result.recommendation === "musharakah" ? t("financing.musharakah") : t("financing.murabaha")}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <Button variant="outline" className="w-full" onClick={handleDownloadPdf}>
                <Download className={`h-4 w-4 ${isRTL ? "ms-2" : "mr-2"}`} />
                {t("common.exportPdf")}
              </Button>
            </div>
          </motion.div>

          {/* Payment Comparison Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card-elevated p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-display font-semibold text-foreground">
                {t("financing.compare.paymentComparisonOverTime")}
              </h4>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{t("financing.compare.showMusharakah")}</span>
                <Switch checked={showMusharakah} onCheckedChange={setShowMusharakah} />
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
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
                  <Area 
                    type="monotone" 
                    dataKey="Murabaha" 
                    stroke="hsl(var(--muted-foreground))" 
                    fill="hsl(var(--muted-foreground) / 0.2)" 
                    strokeWidth={2}
                  />
                  {showMusharakah && (
                    <Area 
                      type="monotone" 
                      dataKey="Musharakah" 
                      stroke="hsl(var(--accent))" 
                      fill="hsl(var(--accent) / 0.2)" 
                      strokeWidth={2}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-xs text-muted-foreground text-center">
              {t("financing.compare.chartNote")}
            </p>
          </motion.div>
        </>
      )}
    </div>
  );
}
