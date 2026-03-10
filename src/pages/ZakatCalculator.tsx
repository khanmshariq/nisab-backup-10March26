import { ZakatGuide } from "@/components/zakat/ZakatGuide";
import { ZakatIntroSection } from "@/components/zakat/ZakatIntroSection";
import { useState, lazy, Suspense, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ZakatForm } from "@/components/zakat/ZakatForm";
import { ZakatResult } from "@/components/zakat/ZakatResult";
import { NisabDisplay } from "@/components/zakat/NisabDisplay";
import { OfficialResources } from "@/components/zakat/OfficialResources";
import { EducationalContent } from "@/components/zakat/EducationalContent";
import { Calculator, Info, Coins, Store, Sprout, Heart, Utensils } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Skeleton } from "@/components/ui/skeleton";
import { RelatedResources } from "@/components/guides/RelatedResources";

// Lazy load additional calculator components
const BusinessZakatCalculator = lazy(() => 
  import("@/components/zakat/BusinessZakatCalculator").then(m => ({ default: m.BusinessZakatCalculator }))
);
const AgriculturalZakatCalculator = lazy(() => 
  import("@/components/zakat/AgriculturalZakatCalculator").then(m => ({ default: m.AgriculturalZakatCalculator }))
);
const ZakatAlFitrCalculator = lazy(() => 
  import("@/components/zakat/ZakatAlFitrCalculator").then(m => ({ default: m.ZakatAlFitrCalculator }))
);
const FidyaKaffarahCalculator = lazy(() => 
  import("@/components/zakat/FidyaKaffarahCalculator").then(m => ({ default: m.FidyaKaffarahCalculator }))
);

export interface ZakatData {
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
}

type CalculatorTab = "personal" | "business" | "agricultural" | "fitr" | "fidya";

const STORAGE_KEY_GOLD_24K999 = "zakat-local-gold24k999-price";
const STORAGE_KEY_GOLD_24K995 = "zakat-local-gold24k995-price";
const STORAGE_KEY_GOLD_22K = "zakat-local-gold22k-price";
const STORAGE_KEY_GOLD_18K = "zakat-local-gold18k-price";
const STORAGE_KEY_SILVER = "zakat-local-silver-price";

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;
const ZAKAT_RATE = 0.025;

function CalculatorSkeleton() {
  return (
    <div className="card-elevated p-6 space-y-4">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="h-20 w-full" />
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
      <Skeleton className="h-12 w-full" />
    </div>
  );
}

export default function ZakatCalculator() {
  const { currency } = useCurrency();
  const { t, language, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<CalculatorTab>("personal");
  
  // Local prices from localStorage - required for calculation
  const [localPrices, setLocalPrices] = useState<{ gold24k999: number | null; gold24k995: number | null; gold22k: number | null; gold18k: number | null; silver: number | null }>(() => {
    if (typeof window !== "undefined") {
      const g24k999 = localStorage.getItem(STORAGE_KEY_GOLD_24K999);
      const g24k995 = localStorage.getItem(STORAGE_KEY_GOLD_24K995);
      const g22k = localStorage.getItem(STORAGE_KEY_GOLD_22K);
      const g18k = localStorage.getItem(STORAGE_KEY_GOLD_18K);
      const savedSilver = localStorage.getItem(STORAGE_KEY_SILVER);
      return {
        gold24k999: g24k999 ? parseFloat(g24k999) : null,
        gold24k995: g24k995 ? parseFloat(g24k995) : null,
        gold22k: g22k ? parseFloat(g22k) : null,
        gold18k: g18k ? parseFloat(g18k) : null,
        silver: savedSilver ? parseFloat(savedSilver) : null,
      };
    }
    return { gold24k999: null, gold24k995: null, gold22k: null, gold18k: null, silver: null };
  });

  // Inject page-specific JSON-LD schema — deferred to avoid blocking render
  useEffect(() => {
    const inject = () => {
      // Remove existing schema on language change
      const existing = document.getElementById("zakat-page-schema");
      if (existing) existing.remove();

      const schema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://nisab.ai/zakat/#webpage",
        "url": "https://nisab.ai/zakat",
        "name": language === "ar" 
          ? "حاسبة الزكاة للذهب والفضة والأعمال - نصاب"
          : "Online Zakat Calculator for Gold, Silver & Business - Nisab",
        "description": language === "ar"
          ? "احسب الزكاة على الذهب والفضة والأسهم وأصول الأعمال بدقة مع حاسبة الزكاة المجانية 2026."
          : "Calculate Zakat on gold, silver, stocks, and business assets accurately with our free 2026 Zakat calculator. Private, Sharia-compliant, and easy to use.",
        "inLanguage": language === "ar" ? "ar" : "en-US",
        "publisher": {
          "@type": "Organization",
          "name": "Nisab.ai",
          "url": "https://nisab.ai",
          "logo": {
            "@type": "ImageObject",
            "url": "https://nisab.ai/favicon.png"
          }
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": language === "ar" ? "الرئيسية" : "Home", "item": "https://nisab.ai" },
            { "@type": "ListItem", "position": 2, "name": language === "ar" ? "حاسبة الزكاة" : "Zakat Calculator", "item": "https://nisab.ai/zakat" }
          ]
        }
      };

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "zakat-page-schema";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    };

    // Use requestIdleCallback to defer non-critical schema injection
    const id = typeof requestIdleCallback !== "undefined"
      ? requestIdleCallback(inject)
      : setTimeout(inject, 100) as unknown as number;

    return () => {
      if (typeof cancelIdleCallback !== "undefined") cancelIdleCallback(id);
      else clearTimeout(id);
      const el = document.getElementById("zakat-page-schema");
      if (el) el.remove();
    };
  }, [language]);

  const [zakatData, setZakatData] = useState<ZakatData>({
    nisabStandard: "gold",
    assets: {
      cash: 0,
      bankBalance: 0,
      gold24k999: 0,
      gold24k995: 0,
      gold22k: 0,
      gold18k: 0,
      silver999: 0,
      silverJewellery: 0,
      stocks: 0,
      mutualFunds: 0,
      crypto: 0,
      businessGoods: 0,
    },
    liabilities: 0,
  });

  const [zakatResult, setZakatResult] = useState<{
    totalAssets: number;
    netAssets: number;
    nisabThreshold: number;
    zakatDue: number;
    isEligible: boolean;
  } | null>(null);

  // Persist local prices to localStorage
  const handleLocalPriceChange = (metal: "gold24k999" | "gold24k995" | "gold22k" | "gold18k" | "silver", value: number | null) => {
    setLocalPrices(prev => ({ ...prev, [metal]: value }));
    
    const keyMap: Record<string, string> = {
      gold24k999: STORAGE_KEY_GOLD_24K999,
      gold24k995: STORAGE_KEY_GOLD_24K995,
      gold22k: STORAGE_KEY_GOLD_22K,
      gold18k: STORAGE_KEY_GOLD_18K,
      silver: STORAGE_KEY_SILVER,
    };
    
    if (value !== null && value > 0) {
      localStorage.setItem(keyMap[metal], value.toString());
    } else {
      localStorage.removeItem(keyMap[metal]);
    }
    
    // Clear result when prices change
    setZakatResult(null);
  };

  const calculateZakat = (data: ZakatData) => {
    if (localPrices.gold24k999 === null || localPrices.gold24k995 === null || localPrices.gold22k === null || localPrices.gold18k === null || localPrices.silver === null) return;

    const goldValue = 
      data.assets.gold24k999 * localPrices.gold24k999 + 
      data.assets.gold24k995 * localPrices.gold24k995 + 
      data.assets.gold22k * localPrices.gold22k + 
      data.assets.gold18k * localPrices.gold18k;
    const silverValue = (data.assets.silver999 + data.assets.silverJewellery) * localPrices.silver;
    
    const totalAssets = 
      data.assets.cash + 
      data.assets.bankBalance +
      goldValue + 
      silverValue + 
      data.assets.stocks + 
      data.assets.mutualFunds +
      data.assets.crypto +
      data.assets.businessGoods;

    const netAssets = totalAssets - data.liabilities;

    // Nisab threshold using manual local prices
    const nisabThreshold = 
      data.nisabStandard === "gold"
        ? GOLD_NISAB_GRAMS * localPrices.gold24k999
        : SILVER_NISAB_GRAMS * localPrices.silver;

    const isEligible = netAssets >= nisabThreshold;
    const zakatDue = isEligible ? netAssets * ZAKAT_RATE : 0;

    setZakatResult({
      totalAssets,
      netAssets,
      nisabThreshold,
      zakatDue,
      isEligible,
    });
  };

  const calculatorTabs = [
    {
      id: "personal" as CalculatorTab,
      label: language === "ar" ? "الزكاة الشخصية" : "Personal Zakat",
      icon: Coins,
      description: language === "ar" ? "الذهب والنقد والاستثمارات" : "Gold, Cash & Investments",
    },
    {
      id: "business" as CalculatorTab,
      label: language === "ar" ? "زكاة الأعمال" : "Business",
      icon: Store,
      description: language === "ar" ? "2.5% على صافي الأصول" : "2.5% on net assets",
    },
    {
      id: "agricultural" as CalculatorTab,
      label: language === "ar" ? "العُشر" : "Agricultural",
      icon: Sprout,
      description: language === "ar" ? "5-10% على المحاصيل" : "5-10% on crops",
    },
    {
      id: "fitr" as CalculatorTab,
      label: language === "ar" ? "زكاة الفطر" : "Zakat al-Fitr",
      icon: Heart,
      description: language === "ar" ? "صاع لكل فرد" : "1 Sa' per person",
    },
    {
      id: "fidya" as CalculatorTab,
      label: language === "ar" ? "الفدية والكفارة" : "Fidya & Kaffarah",
      icon: Utensils,
      description: language === "ar" ? "تعويض الصيام" : "Fast compensation",
    },
  ];

  const renderCalculator = () => {
    switch (activeTab) {
      case "personal":
        return (
          <>
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Calculator Form */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <ZakatForm
                    data={zakatData}
                    setData={setZakatData}
                    localPrices={localPrices}
                    onLocalPriceChange={handleLocalPriceChange}
                    onCalculate={calculateZakat}
                    currencySymbol={currency.symbol}
                  />
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <NisabDisplay
                    nisabStandard={zakatData.nisabStandard}
                    localPrices={localPrices}
                    currency={currency.code}
                  />
                </motion.div>

                {zakatResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <ZakatResult
                      result={zakatResult}
                      inputData={zakatData}
                      localPrices={localPrices}
                    />
                  </motion.div>
                )}

                {/* Official Resources */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <OfficialResources />
                </motion.div>

                {/* Monetization Slot */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="card-elevated p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success shrink-0">
                      <Info className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground">
                        {t("zakat.promo.title")}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {t("zakat.promo.desc")}
                      </p>
                      <button className="mt-3 text-sm font-medium text-accent hover:underline" aria-label={t("zakat.promo.title")}>
                        {t("zakat.promo.title")} →
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
            <EducationalContent calculatorType="personal" />
          </>
        );
      case "business":
        return (
          <>
            <BusinessZakatCalculator />
            <EducationalContent calculatorType="business" />
          </>
        );
      case "agricultural":
        return (
          <>
            <AgriculturalZakatCalculator />
            <EducationalContent calculatorType="agricultural" />
          </>
        );
      case "fitr":
        return (
          <>
            <ZakatAlFitrCalculator />
            <EducationalContent calculatorType="fitr" />
          </>
        );
      case "fidya":
        return (
          <>
            <FidyaKaffarahCalculator />
            <EducationalContent calculatorType="fidya" />
          </>
        );
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>{t("zakat.helmet.title")}</title>
        <meta name="description" content="Easily calculating Zakat on gold, silver, stocks, and assets with our free Zakat calculator. Sharia-compliant tools to manage your investments confidently." />
        <link rel="canonical" href="https://nisab.ai/zakat" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content={t("zakat.helmet.title")} />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/zakat" />
        <meta property="og:description" content="Easily calculating Zakat on gold, silver, stocks, and assets with our free Zakat calculator. Sharia-compliant tools to manage your investments confidently." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content={t("zakat.helmet.title")} />
        <meta name="twitter:description" content="Easily calculating Zakat on gold, silver, stocks, and assets with our free Zakat calculator. Sharia-compliant tools to manage your investments confidently." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Calculator className={`h-4 w-4 ${isRTL ? "icon-directional" : ""}`} />
              {t("nav.zakat")}
            </div>
            <h1 className="font-display text-3xl font-black text-foreground md:text-4xl">
              {t("zakat.h1")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("zakat.subtitle")}
            </p>
          </motion.div>

          {/* SEO Intro Section */}
          <ZakatIntroSection />

          {/* Calculator Type Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 bg-muted/30 p-2 rounded-xl">
              {calculatorTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative p-3 rounded-lg transition-all text-center ${
                      isActive
                        ? "bg-card shadow-md border border-border/50"
                        : "hover:bg-card/50"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`p-2 rounded-lg ${isActive ? "bg-accent/10" : "bg-muted"}`}>
                        <Icon className={`h-5 w-5 ${isActive ? "text-accent" : "text-muted-foreground"}`} />
                      </div>
                      <span className={`text-sm font-semibold ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                        {tab.label}
                      </span>
                      <span className="text-xs text-muted-foreground hidden sm:block">
                        {tab.description}
                      </span>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="activeZakatTab"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-accent rounded-t-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Active Calculator */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Suspense fallback={<CalculatorSkeleton />}>
              {renderCalculator()}
            </Suspense>
          </motion.div>

          {/* Privacy Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <p className="text-xs text-muted-foreground">
              🔒 {language === "ar" 
                ? "جميع الحسابات تتم محلياً على جهازك. لا يتم إرسال أي بيانات مالية إلى أي خادم."
                : "All calculations are performed locally on your device. No financial data is ever sent to any server."}
            </p>
          </motion.div>
          
          {/* Related Resources */}
          <RelatedResources context="zakat" />
          
          <ZakatGuide />
        </div>
      </section>
    </Layout>
  );
}
