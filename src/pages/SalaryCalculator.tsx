import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SalaryCalculatorForm } from "@/components/salary/SalaryCalculatorForm";
import { SalaryResult } from "@/components/salary/SalaryResult";
import { Wallet, Info } from "lucide-react";
import { useCurrency, SUPPORTED_CURRENCIES } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

export interface SalaryData {
  grossSalary: number;
  region: string;
  // For UAE/Saudi
  housingAllowance?: number;
  yearsOfService?: number;
}

export interface SalaryResult {
  grossSalary: number;
  tax: number;
  nationalInsurance: number;
  netPay: number;
  zakatableSavings: number;
  gratuity?: number;
  regionLabel: string;
}

// Region to default currency mapping
const REGION_CURRENCIES: Record<string, string> = {
  usa: "USD",
  uk: "GBP",
  europe: "EUR",
  uae: "AED",
  saudi: "SAR",
  canada: "CAD",
  australia: "AUD",
  india: "INR",
  pakistan: "PKR",
};

export default function SalaryCalculator() {
  const [selectedRegion, setSelectedRegion] = useState("usa");
  const [result, setResult] = useState<SalaryResult | null>(null);
  const { setCurrency, getCurrencyByCode } = useCurrency();
  const { t, isRTL } = useLanguage();

  // Region display info with translation keys
  const REGIONS = [
    { id: "usa", labelKey: "region.usa", flag: "🇺🇸" },
    { id: "uk", labelKey: "region.uk", flag: "🇬🇧" },
    { id: "europe", labelKey: "region.europe", flag: "🇪🇺" },
    { id: "uae", labelKey: "region.uae", flag: "🇦🇪" },
    { id: "saudi", labelKey: "region.saudi", flag: "🇸🇦" },
    { id: "canada", labelKey: "region.canada", flag: "🇨🇦" },
    { id: "australia", labelKey: "region.australia", flag: "🇦🇺" },
    { id: "india", labelKey: "region.india", flag: "🇮🇳" },
    { id: "pakistan", labelKey: "region.pakistan", flag: "🇵🇰" },
  ];

  // Update currency when region changes
  useEffect(() => {
    const regionCurrency = REGION_CURRENCIES[selectedRegion];
    if (regionCurrency) {
      const currencyObj = getCurrencyByCode(regionCurrency);
      setCurrency(currencyObj);
    }
  }, [selectedRegion, setCurrency, getCurrencyByCode]);

  const calculateSalary = (data: SalaryData) => {
    const { grossSalary, region, housingAllowance = 0, yearsOfService = 0 } = data;
    
    let tax = 0;
    let nationalInsurance = 0;
    let netPay = grossSalary;
    let gratuity: number | undefined;
    let regionLabel = "";

    switch (region) {
      case "usa":
        // Simplified US tax calculation (progressive brackets)
        regionLabel = "United States";
        if (grossSalary > 578125) {
          tax = grossSalary * 0.37;
        } else if (grossSalary > 231250) {
          tax = grossSalary * 0.35;
        } else if (grossSalary > 89075) {
          tax = grossSalary * 0.24;
        } else if (grossSalary > 41775) {
          tax = grossSalary * 0.22;
        } else if (grossSalary > 10275) {
          tax = grossSalary * 0.12;
        } else {
          tax = grossSalary * 0.10;
        }
        nationalInsurance = Math.min(grossSalary * 0.0765, 160200 * 0.0765); // FICA
        netPay = grossSalary - tax - nationalInsurance;
        break;

      case "uk":
        regionLabel = "United Kingdom";
        // UK Tax bands 2024/25
        if (grossSalary > 125140) {
          tax = (grossSalary - 125140) * 0.45 + 37701 * 0.40 + 37570 * 0.20;
        } else if (grossSalary > 50270) {
          tax = (grossSalary - 50270) * 0.40 + 37570 * 0.20;
        } else if (grossSalary > 12570) {
          tax = (grossSalary - 12570) * 0.20;
        }
        // NI
        if (grossSalary > 50270) {
          nationalInsurance = (50270 - 12570) * 0.12 + (grossSalary - 50270) * 0.02;
        } else if (grossSalary > 12570) {
          nationalInsurance = (grossSalary - 12570) * 0.12;
        }
        netPay = grossSalary - tax - nationalInsurance;
        break;

      case "europe":
        regionLabel = "Europe (Germany)";
        // Simplified German tax
        if (grossSalary > 62810) {
          tax = grossSalary * 0.42;
        } else if (grossSalary > 16956) {
          tax = grossSalary * 0.28;
        } else if (grossSalary > 10908) {
          tax = grossSalary * 0.14;
        }
        nationalInsurance = grossSalary * 0.20; // Social contributions
        netPay = grossSalary - tax - nationalInsurance;
        break;

      case "canada":
        regionLabel = "Canada";
        // Simplified Canadian federal tax
        if (grossSalary > 235675) {
          tax = grossSalary * 0.33;
        } else if (grossSalary > 165430) {
          tax = grossSalary * 0.29;
        } else if (grossSalary > 106717) {
          tax = grossSalary * 0.26;
        } else if (grossSalary > 53359) {
          tax = grossSalary * 0.205;
        } else {
          tax = grossSalary * 0.15;
        }
        nationalInsurance = Math.min(grossSalary * 0.0595, 3867); // CPP
        netPay = grossSalary - tax - nationalInsurance;
        break;

      case "australia":
        regionLabel = "Australia";
        // Australian tax brackets 2024-25
        if (grossSalary > 190000) {
          tax = 51667 + (grossSalary - 190000) * 0.45;
        } else if (grossSalary > 135000) {
          tax = 31288 + (grossSalary - 135000) * 0.37;
        } else if (grossSalary > 45000) {
          tax = 5092 + (grossSalary - 45000) * 0.30;
        } else if (grossSalary > 18200) {
          tax = (grossSalary - 18200) * 0.19;
        }
        nationalInsurance = grossSalary * 0.02; // Medicare levy
        netPay = grossSalary - tax - nationalInsurance;
        break;

      case "india":
        regionLabel = "India";
        // Indian new tax regime 2024-25
        if (grossSalary > 1500000) {
          tax = 150000 + (grossSalary - 1500000) * 0.30;
        } else if (grossSalary > 1200000) {
          tax = 90000 + (grossSalary - 1200000) * 0.20;
        } else if (grossSalary > 900000) {
          tax = 45000 + (grossSalary - 900000) * 0.15;
        } else if (grossSalary > 600000) {
          tax = 15000 + (grossSalary - 600000) * 0.10;
        } else if (grossSalary > 300000) {
          tax = (grossSalary - 300000) * 0.05;
        }
        // Add 4% cess on tax
        tax = tax * 1.04;
        netPay = grossSalary - tax;
        break;

      case "pakistan":
        regionLabel = "Pakistan";
        // Pakistan tax slabs 2024
        if (grossSalary > 4100000) {
          tax = 1095000 + (grossSalary - 4100000) * 0.35;
        } else if (grossSalary > 3200000) {
          tax = 645000 + (grossSalary - 3200000) * 0.30;
        } else if (grossSalary > 2200000) {
          tax = 345000 + (grossSalary - 2200000) * 0.25;
        } else if (grossSalary > 1200000) {
          tax = 145000 + (grossSalary - 1200000) * 0.20;
        } else if (grossSalary > 600000) {
          tax = 15000 + (grossSalary - 600000) * 0.15;
        }
        netPay = grossSalary - tax;
        break;

      case "uae":
        regionLabel = "United Arab Emirates";
        // No income tax in UAE
        const totalUAE = grossSalary + housingAllowance;
        netPay = totalUAE;
        // Gratuity: 21 days for first 5 years, 30 days after
        if (yearsOfService > 0) {
          const dailySalary = grossSalary / 30;
          if (yearsOfService <= 5) {
            gratuity = dailySalary * 21 * yearsOfService;
          } else {
            gratuity = (dailySalary * 21 * 5) + (dailySalary * 30 * (yearsOfService - 5));
          }
        }
        break;

      case "saudi":
        regionLabel = "Saudi Arabia";
        // No income tax for individuals
        const totalSaudi = grossSalary + housingAllowance;
        netPay = totalSaudi;
        // End of Service Benefit (similar structure to UAE)
        if (yearsOfService > 0) {
          const dailySalarySA = grossSalary / 30;
          if (yearsOfService <= 5) {
            gratuity = dailySalarySA * 15 * yearsOfService; // Half month per year for first 5 years
          } else {
            gratuity = (dailySalarySA * 15 * 5) + (dailySalarySA * 30 * (yearsOfService - 5)); // Full month after 5 years
          }
        }
        break;
    }

    // Potential Zakatable Savings (estimated at 20% of net, NOT a religious ruling)
    const zakatableSavings = netPay * 0.20 * 0.025; // Monthly potential Zakat on 20% savings

    setResult({
      grossSalary,
      tax,
      nationalInsurance,
      netPay,
      zakatableSavings,
      gratuity,
      regionLabel,
    });
  };

  return (
    <Layout>
      <Helmet>
        <title>{t("salary.title")} | Nisab.ai</title>
        <meta name="description" content="Calculate Zakat on your monthly salary and bonus accurately. Use our 2026 Shariah-compliant tool to understand your halal income." />
        <link rel="canonical" href="https://nisab.ai/salary" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="Halal Salary Calculator | Nisab.ai" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/salary" />
        <meta property="og:description" content="Calculate Zakat on your monthly salary and bonus accurately. Use our 2026 Shariah-compliant tool to understand your halal income." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Halal Salary Calculator | Nisab.ai" />
        <meta name="twitter:description" content="Calculate Zakat on your monthly salary and bonus accurately. Use our 2026 Shariah-compliant tool to understand your halal income." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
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
              <Wallet className={`h-4 w-4 ${isRTL ? "icon-directional" : ""}`} />
              {t("nav.salary")}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("salary.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("salary.subtitle")}
            </p>
          </motion.div>

          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">Monthly Halal Income &amp; Zakat Breakdown</h2>

          {/* Tabs */}
          <Tabs value={selectedRegion} onValueChange={setSelectedRegion} className="w-full">
            <TabsList className="mx-auto mb-8 flex w-full max-w-4xl flex-wrap h-auto gap-1 p-1">
              {REGIONS.map((region) => (
                <TabsTrigger key={region.id} value={region.id} className="text-xs sm:text-sm flex-1 min-w-[70px]">
                  <span className="hidden sm:inline">{region.flag} </span>
                  {t(region.labelKey)}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Form */}
              <motion.div
                key={selectedRegion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <SalaryCalculatorForm
                  region={selectedRegion}
                  onCalculate={calculateSalary}
                />
              </motion.div>

              {/* Results */}
              <div className="space-y-6">
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SalaryResult result={result} region={selectedRegion} />
                  </motion.div>
                )}

                {/* Disclaimer */}
                <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
                  <Info className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  <div className="text-sm text-muted-foreground">
                    <strong>{t("common.important")}:</strong> {t("salary.disclaimer")}
                  </div>
                </div>
              </div>
            </div>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
