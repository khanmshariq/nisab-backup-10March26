import { motion } from "framer-motion";
import { Shield, Scale, FileText, Heart, Target, Users, BookOpen, Lock, Globe, Code } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t, isRTL } = useLanguage();

  const sections = [
    {
      icon: Target,
      titleKey: "about.mission.title",
      contentKey: "about.mission.content",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Shield,
      titleKey: "about.sharia.title",
      contentKey: "about.sharia.content",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: FileText,
      titleKey: "about.financial.title",
      contentKey: "about.financial.content",
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
  ];

  return (
    <Layout>
      <Helmet>
        <title>{t("about.title")} | Nisab.ai</title>
        <meta name="description" content="Learn how Nisab.ai provides transparent, Shariah-compliant AI tools to help Muslims manage wealth with Barakah and spiritual integrity." />
        <link rel="canonical" href="https://nisab.ai/about" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="About Nisab.ai | Shariah-Compliant AI Tools" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/about" />
        <meta property="og:description" content="Learn how Nisab.ai provides transparent, Shariah-compliant AI tools to help Muslims manage wealth with Barakah and spiritual integrity." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="About Nisab.ai | Shariah-Compliant AI Tools" />
        <meta name="twitter:description" content="Learn how Nisab.ai provides transparent, Shariah-compliant AI tools to help Muslims manage wealth with Barakah and spiritual integrity." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <div className="container py-12 md:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <BookOpen className="h-4 w-4" />
            {t("about.badge")}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("about.title")}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t("about.subtitle")}
          </p>
        </motion.div>

        {/* Our Mission - Enhanced Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="card-elevated p-8 md:p-10 bg-accent/5 border-accent/20">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                <Target className="h-7 w-7 text-accent" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-black text-foreground mb-2">
                  {t("about.mission.title")}
                </h2>
                <p className="text-accent font-medium">{t("about.missionSubtitle")}</p>
              </div>
            </div>
            
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nisab.ai was created with a singular vision: to provide Muslims worldwide with a <strong className="text-foreground">privacy-first, accurate, and Shariah-compliant</strong> suite of Islamic finance tools. We believe that managing your financial obligations to Allah should not require sacrificing your privacy or trusting third parties with sensitive financial data.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our platform is built on three foundational principles:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li><strong className="text-foreground">Zero Data Collection:</strong> All calculations happen locally on your device. We have no database, no user accounts, and no server-side processing of financial data.</li>
                <li><strong className="text-foreground">Scholarly Accuracy:</strong> Our calculators follow established Fiqh rulings from the four major schools of Islamic jurisprudence, with options to customize based on your preferred methodology.</li>
                <li><strong className="text-foreground">Global Accessibility:</strong> Supporting multiple currencies and manual price entry ensures accurate calculations whether you're in New York, London, Dubai, or Jakarta.</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to making Shariah-compliant finance accessible to every Muslim, regardless of technical expertise or geographic location. Our tools are free to use, and we sustain the platform through non-intrusive advertising while never compromising on user privacy.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Technical Architecture Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="card-elevated p-8 md:p-10">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                <Code className="h-7 w-7 text-emerald-500" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-black text-foreground mb-2">
                  {t("about.archTitle")}
                </h2>
                <p className="text-muted-foreground">{t("about.archSubtitle")}</p>
              </div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3 mt-6">
              <div className="p-4 rounded-lg bg-muted/50">
                <Lock className="h-6 w-6 text-accent mb-3" />
                <h3 className="font-display font-semibold text-foreground mb-2">{t("about.clientSide.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("about.clientSide.desc")}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <Shield className="h-6 w-6 text-accent mb-3" />
                <h3 className="font-display font-semibold text-foreground mb-2">{t("about.noDatabase.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("about.noDatabase.desc")}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <Globe className="h-6 w-6 text-accent mb-3" />
                <h3 className="font-display font-semibold text-foreground mb-2">{t("about.manualEntry.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("about.manualEntry.desc")}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Sections */}
        <div className="grid gap-8 md:gap-10 max-w-4xl mx-auto">
          {sections.slice(1).map((section, index) => (
            <motion.div
              key={section.titleKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="card-elevated p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${section.bgColor}`}>
                  <section.icon className={`h-6 w-6 ${section.color}`} />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                    {t(section.titleKey)}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(section.contentKey)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h2 className="font-display text-2xl font-bold text-foreground text-center mb-8">
            {t("about.values.title")}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Shield, key: "privacy" },
              { icon: Scale, key: "accuracy" },
              { icon: Users, key: "accessibility" },
            ].map((value, index) => (
              <motion.div
                key={value.key}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="card-elevated p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {t(`about.values.${value.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`about.values.${value.key}.desc`)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Data Source Attribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center space-y-2"
        >
          <p className="text-sm text-muted-foreground">
            {t("about.dataAttribution")}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("about.hadithAttribution")}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Heart className="h-4 w-4 text-destructive" />
            <span>{t("about.cta")}</span>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}