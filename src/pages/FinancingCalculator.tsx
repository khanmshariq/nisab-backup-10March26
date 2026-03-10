import { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MurabahaCalculator } from "@/components/financing/MurabahaCalculator";
import { IjarahCalculator } from "@/components/financing/IjarahCalculator";
import { MusharakahCalculator } from "@/components/financing/MusharakahCalculator";
import { FinancingComparison } from "@/components/financing/FinancingComparison";
import { Building2, Home, Handshake, Scale, Info } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FinancingCalculator() {
  const [activeTab, setActiveTab] = useState("murabaha");
  const { isRTL, t } = useLanguage();

  return (
    <Layout>
      <Helmet>
        <title>{t("financing.title")} | Nisab.ai</title>
        <meta name="description" content="Estimate your monthly payments with our Shariah-compliant financing calculator. Compare Murabaha and Ijarah costs for homes with zero Riba." />
        <link rel="canonical" href="https://nisab.ai/financing" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="Islamic Financing Calculator | Nisab.ai" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/financing" />
        <meta property="og:description" content="Estimate your monthly payments with our Shariah-compliant financing calculator. Compare Murabaha and Ijarah costs for homes with zero Riba." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Islamic Financing Calculator | Nisab.ai" />
        <meta name="twitter:description" content="Estimate your monthly payments with our Shariah-compliant financing calculator. Compare Murabaha and Ijarah costs for homes with zero Riba." />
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
              <Building2 className={`h-4 w-4 ${isRTL ? "icon-directional" : ""}`} />
              {t("financing.badge")}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("financing.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("financing.subtitle")}
            </p>
          </motion.div>

          {/* Info Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 rounded-lg bg-accent/5 border border-accent/20 p-4"
          >
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-accent mt-0.5 shrink-0" />
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">{t("financing.howItWorks")}</strong> {t("financing.infoBanner")}
              </p>
            </div>
          </motion.div>

          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">Estimate Shariah-Compliant Financing Costs</h2>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mx-auto mb-8 grid w-full max-w-3xl grid-cols-4 h-auto gap-1 p-1">
              <TabsTrigger value="murabaha" className="text-xs sm:text-sm flex items-center gap-1.5 py-3">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">{t("financing.murabaha")}</span>
                <span className="sm:hidden">{t("financing.murabaha")}</span>
              </TabsTrigger>
              <TabsTrigger value="ijarah" className="text-xs sm:text-sm flex items-center gap-1.5 py-3">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">{t("financing.ijarah")}</span>
                <span className="sm:hidden">{t("financing.ijarah")}</span>
              </TabsTrigger>
              <TabsTrigger value="musharakah" className="text-xs sm:text-sm flex items-center gap-1.5 py-3">
                <Handshake className="h-4 w-4" />
                <span className="hidden sm:inline">{t("financing.musharakah")}</span>
                <span className="sm:hidden">{t("financing.musharakah")}</span>
              </TabsTrigger>
              <TabsTrigger value="compare" className="text-xs sm:text-sm flex items-center gap-1.5 py-3">
                <Scale className="h-4 w-4" />
                <span className="hidden sm:inline">{t("financing.compare")}</span>
                <span className="sm:hidden">{t("financing.compare")}</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="murabaha">
              <MurabahaCalculator />
            </TabsContent>

            <TabsContent value="ijarah">
              <IjarahCalculator />
            </TabsContent>

            <TabsContent value="musharakah">
              <MusharakahCalculator />
            </TabsContent>

            <TabsContent value="compare">
              <FinancingComparison />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
}
