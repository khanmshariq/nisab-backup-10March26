import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TrendingUp, Info, Save } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSavedCalculations } from "@/hooks/useSavedCalculations";
import { toast } from "sonner";
import { RelatedResources } from "@/components/guides/RelatedResources";

interface InvestmentData {
  initialAmount: number;
  monthlyContribution: number;
  expectedReturn: number;
  durationYears: number;
  isCompound: boolean;
}

interface ChartDataPoint {
  year: number;
  contributed: number;
  totalValue: number;
}

export default function InvestmentCalculator() {
  const [data, setData] = useState<InvestmentData>({
    initialAmount: 10000,
    monthlyContribution: 500,
    expectedReturn: 8,
    durationYears: 10,
    isCompound: true,
  });

  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [finalValue, setFinalValue] = useState<{ contributed: number; totalValue: number; profit: number } | null>(null);

  const { currency } = useCurrency();
  const { t, isRTL } = useLanguage();
  const { saveCalculation } = useSavedCalculations();

  const calculateInvestment = () => {
    const { initialAmount, monthlyContribution, expectedReturn, durationYears, isCompound } = data;
    const monthlyRate = expectedReturn / 100 / 12;
    const newChartData: ChartDataPoint[] = [];

    for (let year = 0; year <= durationYears; year++) {
      const months = year * 12;
      const totalContributed = initialAmount + monthlyContribution * months;

      let totalValue: number;
      if (isCompound) {
        // Compound growth formula with monthly contributions
        const futureValuePrincipal = initialAmount * Math.pow(1 + monthlyRate, months);
        const futureValueContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
        totalValue = futureValuePrincipal + (months > 0 ? futureValueContributions : 0);
      } else {
        // Simple profit (linear)
        const totalInvested = initialAmount + monthlyContribution * months;
        totalValue = totalInvested * (1 + (expectedReturn / 100) * year);
      }

      newChartData.push({
        year,
        contributed: Math.round(totalContributed),
        totalValue: Math.round(totalValue),
      });
    }

    setChartData(newChartData);
    const final = newChartData[newChartData.length - 1];
    setFinalValue({
      contributed: final.contributed,
      totalValue: final.totalValue,
      profit: final.totalValue - final.contributed,
    });
  };

  const formatCurrency = (value: number) => {
    return `${currency.symbol}${value.toLocaleString()}`;
  };

  const handleSave = () => {
    if (!finalValue) return;
    
    saveCalculation({
      type: "financing",
      currencyCode: currency.code,
      data: {
        financingType: "murabaha",
        principal: data.initialAmount,
        duration: data.durationYears * 12,
        rate: data.expectedReturn,
      },
      result: {
        monthlyPayment: Math.round(finalValue.totalValue / (data.durationYears * 12)),
        totalPayment: finalValue.totalValue,
        totalProfit: finalValue.profit,
      },
    });
    toast.success(t("dashboard.calculationSaved"));
  };

  return (
    <Layout>
      <Helmet>
        <title>{t("investment.helmet.title")}</title>
        <meta name="description" content={t("investment.helmet.desc")} />
        <link rel="canonical" href="https://nisab.ai/investment" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content={t("investment.helmet.title")} />
        <meta property="og:description" content={t("investment.helmet.desc")} />
        <meta property="og:url" content="https://nisab.ai/investment" />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <TrendingUp className="h-4 w-4" />
              {t("investment.badge")}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("investment.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("investment.subtitle")}
            </p>
          </motion.div>

          <h2 className="text-2xl font-semibold text-foreground mb-6">Analyze Halal Returns &amp; Portfolio Purification</h2>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card-elevated p-6 md:p-8 space-y-6"
            >
              <div>
                <Label htmlFor="initialAmount">{t("investment.initialAmount")}</Label>
                <div className="mt-2 relative">
                  <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>{currency.symbol}</span>
                  <Input
                    id="initialAmount"
                    type="number"
                    min="0"
                    value={data.initialAmount}
                    onChange={(e) => setData({ ...data, initialAmount: parseFloat(e.target.value) || 0 })}
                    className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="monthlyContribution">{t("investment.monthlyContribution")}</Label>
                <div className="mt-2 relative">
                  <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>{currency.symbol}</span>
                  <Input
                    id="monthlyContribution"
                    type="number"
                    min="0"
                    value={data.monthlyContribution}
                    onChange={(e) => setData({ ...data, monthlyContribution: parseFloat(e.target.value) || 0 })}
                    className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="expectedReturn">{t("investment.expectedReturn")}</Label>
                <div className="mt-2 relative">
                  <Input
                    id="expectedReturn"
                    type="number"
                    min="0"
                    max="50"
                    step="0.5"
                    value={data.expectedReturn}
                    onChange={(e) => setData({ ...data, expectedReturn: parseFloat(e.target.value) || 0 })}
                    className="h-12"
                  />
                  <span className={`absolute ${isRTL ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>%</span>
                </div>
              </div>

              <div>
                <Label htmlFor="durationYears">{t("investment.duration")}</Label>
                <Input
                  id="durationYears"
                  type="number"
                  min="1"
                  max="50"
                  value={data.durationYears}
                  onChange={(e) => setData({ ...data, durationYears: parseInt(e.target.value) || 1 })}
                  className="mt-2 h-12"
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4">
                <div>
                  <Label htmlFor="compoundToggle" className="font-medium">{t("investment.compoundToggle")}</Label>
                  <p className="text-sm text-muted-foreground">{t("investment.compoundVsSimple")}</p>
                </div>
                <Switch
                  id="compoundToggle"
                  checked={data.isCompound}
                  onCheckedChange={(checked) => setData({ ...data, isCompound: checked })}
                />
              </div>

              <Button onClick={calculateInvestment} className="btn-accent w-full h-12" size="lg">
                <TrendingUp className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
                {t("investment.calculateBtn")}
              </Button>
            </motion.div>

            {/* Chart & Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Chart */}
              <div className="card-elevated p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  {t("investment.chartTitle")}
                </h3>
                {chartData.length > 0 ? (
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorContributed" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis 
                          dataKey="year" 
                          tickFormatter={(value) => `${t("common.year").charAt(0)}${value}`}
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <YAxis 
                          tickFormatter={(value) => `${currency.symbol}${(value / 1000).toFixed(0)}k`}
                          stroke="hsl(var(--muted-foreground))"
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                          formatter={(value: number) => [formatCurrency(value), '']}
                          labelFormatter={(label) => `${t("common.year")} ${label}`}
                        />
                        <Legend 
                          formatter={(value) => value === "contributed" ? t("investment.totalContributed") : t("investment.totalValue")}
                        />
                        <Area
                          type="monotone"
                          dataKey="contributed"
                          name={t("investment.totalContributed")}
                          stroke="hsl(var(--muted-foreground))"
                          fillOpacity={1}
                          fill="url(#colorContributed)"
                        />
                        <Area
                          type="monotone"
                          dataKey="totalValue"
                          name={t("investment.totalValue")}
                          stroke="hsl(var(--accent))"
                          fillOpacity={1}
                          fill="url(#colorValue)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-80 flex items-center justify-center text-muted-foreground">
                    {t("investment.chartPlaceholder")}
                  </div>
                )}
              </div>

              {/* Results */}
              {finalValue && (
                <>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="card-elevated p-6 text-center">
                      <div className="text-sm font-medium text-muted-foreground">{t("investment.totalContributed")}</div>
                      <div className="mt-2 font-display text-2xl font-bold text-foreground">
                        {formatCurrency(finalValue.contributed)}
                      </div>
                    </div>
                    <div className="card-elevated p-6 text-center">
                      <div className="text-sm font-medium text-muted-foreground">{t("investment.totalValue")}</div>
                      <div className="mt-2 font-display text-2xl font-bold text-accent">
                        {formatCurrency(finalValue.totalValue)}
                      </div>
                    </div>
                    <div className="card-elevated p-6 text-center">
                      <div className="text-sm font-medium text-muted-foreground">{t("investment.projectedProfit")}</div>
                      <div className="mt-2 font-display text-2xl font-bold text-success">
                        +{formatCurrency(finalValue.profit)}
                      </div>
                    </div>
                  </div>

                  {/* Save Button */}
                  <Button variant="outline" className="w-full" size="lg" onClick={handleSave}>
                    <Save className={`h-4 w-4 ${isRTL ? "ms-2" : "mr-2"}`} />
                    {t("dashboard.saveCalculation")}
                  </Button>
                </>
              )}

              {/* Disclaimer */}
              <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
                <Info className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <strong>{t("investment.educationalNote")}:</strong> {t("investment.disclaimer")}
                </p>
              </div>

              {/* Monetization Slot */}
              <div className="card-elevated p-6 bg-gradient-to-r from-accent/5 to-success/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-semibold text-foreground">
                      {t("investment.ctaTitle")}
                    </h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("investment.ctaDesc")}
                    </p>
                  </div>
                  <Button className="btn-accent">
                    {t("investment.ctaBtn")}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Resources */}
          <RelatedResources context="investment" />
        </div>
      </section>
    </Layout>
  );
}
