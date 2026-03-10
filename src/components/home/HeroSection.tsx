import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Shield, Calculator, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function HeroSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          {/* Nisab Rate Cards — no animation for LCP */}
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            {/* Gold Nisab Card */}
            <div className="rounded-2xl border border-yellow-500/30 bg-gradient-to-br from-yellow-50/50 to-amber-50/50 dark:from-yellow-950/20 dark:to-amber-950/20 backdrop-blur-sm px-5 py-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500" />
                <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">
                  {t("zakat.gold")} ({t("zakat.nisab.goldStandard")})
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                {t("hero.nisabGoldDesc")}
              </p>
              <Button asChild variant="outline" size="sm" className="w-full border-yellow-500/30 hover:bg-yellow-50 dark:hover:bg-yellow-950/30">
                <Link to="/zakat">
                  <Calculator className="h-4 w-4 me-2" />
                  {t("hero.enterLocalPrice")}
                </Link>
              </Button>
            </div>

            {/* Silver Nisab Card */}
            <div className="rounded-2xl border border-slate-400/30 bg-gradient-to-br from-slate-50/50 to-gray-50/50 dark:from-slate-950/20 dark:to-gray-950/20 backdrop-blur-sm px-5 py-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-br from-slate-300 to-gray-400" />
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {t("zakat.silver")} ({t("zakat.nisab.silverStandard")})
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                {t("hero.nisabSilverDesc")}
              </p>
              <Button asChild variant="outline" size="sm" className="w-full border-slate-400/30 hover:bg-slate-50 dark:hover:bg-slate-950/30">
                <Link to="/zakat">
                  <Calculator className="h-4 w-4 me-2" />
                  {t("hero.enterLocalPrice")}
                </Link>
              </Button>
            </div>
          </div>

          {/* Check Local Rates Link — no animation */}
          <div className="mb-8">
            <a
              href="https://www.livepriceofgold.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              {t("hero.checkLocalRates")}
            </a>
          </div>

          {/* Heading — no animation for LCP, fetchpriority high */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {t("hero.h1Prefix")} <span className="gradient-text">{t("hero.h1Highlight")}</span> {t("hero.h1Year")}
          </h1>

          {/* Intro paragraph — no animation for FCP */}
          <p className="mt-6 text-base text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            {t("hero.introParagraph")}
          </p>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-4 text-lg text-muted-foreground md:text-xl"
          >
            {t("home.subtitle")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="btn-accent h-12 px-8 text-base">
              <Link to="/zakat">
                <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "me-2"}`} />
                {t("home.ctaZakat")}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
              <Link to="/investment">
                {t("home.ctaInvestment")}
                <ArrowRight className={`h-5 w-5 ${isRTL ? "me-2 icon-directional" : "ms-2"}`} />
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators — no animation */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span>{t("home.trustPrivacy")}</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span>{t("home.trustNoAccount")}</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-accent" />
              <span>{t("home.trustManualPrices")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
