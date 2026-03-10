import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { HawlTrackerCard } from "@/components/dashboard/HawlTrackerCard";
import { SavedCalculationsCard } from "@/components/dashboard/SavedCalculationsCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { Calculator, Wallet, Building2, TrendingUp, Plus, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
const quickLinks = [
  { to: "/zakat", icon: Calculator, labelKey: "nav.zakat", color: "from-emerald-500/20 to-emerald-600/10" },
  { to: "/salary", icon: Wallet, labelKey: "nav.salary", color: "from-blue-500/20 to-blue-600/10" },
  { to: "/financing", icon: Building2, labelKey: "nav.financing", color: "from-purple-500/20 to-purple-600/10" },
  { to: "/investment", icon: TrendingUp, labelKey: "nav.investment", color: "from-amber-500/20 to-amber-600/10" },
];

const quickActions = [
  { to: "/zakat", icon: Calculator, labelKey: "dashboard.newZakat" },
  { to: "/salary", icon: Wallet, labelKey: "dashboard.newSalary" },
  { to: "/investment", icon: TrendingUp, labelKey: "dashboard.newInvestment" },
];

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <Layout>
      <Helmet>
        <title>{t("dashboard.title")} | Nisab.ai</title>
        <meta name="description" content="Access your private wealth overview. Track your Zakat progress and religious financial goals in one secure, AI-powered dashboard." />
        <link rel="canonical" href="https://nisab.ai/dashboard" />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content="Your Dashboard | Nisab.ai" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/dashboard" />
        <meta property="og:description" content="Access your private wealth overview. Track your Zakat progress and religious financial goals in one secure, AI-powered dashboard." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Your Dashboard | Nisab.ai" />
        <meta name="twitter:description" content="Access your private wealth overview. Track your Zakat progress and religious financial goals in one secure, AI-powered dashboard." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <div className="container mx-auto py-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold tracking-tight">{t("dashboard.title")}</h1>
          <p className="text-muted-foreground mt-2">{t("dashboard.subtitle")}</p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <Link key={action.to} to={action.to}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="h-3 w-3" />
                  <action.icon className="h-4 w-4" />
                  {t(action.labelKey)}
                </Button>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickLinks.map((link, index) => (
            <motion.div
              key={link.to}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Link to={link.to}>
                <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                  <CardContent className={`p-4 bg-gradient-to-br ${link.color} flex flex-col items-center text-center`}>
                    <link.icon className="h-8 w-8 text-primary mb-2" />
                    <span className="font-medium text-sm">{t(link.labelKey)}</span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <h2 className="text-2xl font-semibold text-foreground mb-6">Your Personalized Wealth &amp; Zakat Overview</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <HawlTrackerCard />
          <SavedCalculationsCard />
        </div>

        {/* Privacy Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-4 rounded-lg bg-muted/50 border border-border"
        >
          <div className="flex items-center justify-center gap-3">
            <Shield className="h-5 w-5 text-primary" />
            <p className="text-center text-sm text-muted-foreground">
              {t("dashboard.privacyNote")}
            </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
