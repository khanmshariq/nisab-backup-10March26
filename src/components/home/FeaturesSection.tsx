import { Calculator, TrendingUp, Wallet, Clock } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { useLanguage } from "@/contexts/LanguageContext";

export function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    {
      titleKey: "features.zakat.title",
      descKey: "features.zakat.desc",
      icon: Calculator,
      href: "/zakat",
    },
    {
      titleKey: "features.investment.title",
      descKey: "features.investment.desc",
      icon: TrendingUp,
      href: "/investment",
    },
    {
      titleKey: "features.salary.title",
      descKey: "features.salary.desc",
      icon: Wallet,
      href: "/salary",
    },
    {
      titleKey: "features.prayer.title",
      descKey: "features.prayer.desc",
      icon: Clock,
      href: "/prayer-times",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            {t("features.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t("features.subtitle")}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.href}
              title={t(feature.titleKey)}
              description={t(feature.descKey)}
              icon={feature.icon}
              href={feature.href}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
