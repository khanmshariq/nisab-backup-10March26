import { TrendingUp, Shield, Briefcase } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function WhyChooseSection() {
  const { t, isRTL } = useLanguage();

  const features = [
    { icon: TrendingUp, titleKey: "why.realtime.title", descKey: "why.realtime.desc" },
    { icon: Shield, titleKey: "why.private.title", descKey: "why.private.desc" },
    { icon: Briefcase, titleKey: "why.business.title", descKey: "why.business.desc" },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t("why.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("why.subtitle")}
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.titleKey} className="relative rounded-2xl border border-border bg-card p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <feature.icon className={`h-6 w-6 text-accent ${isRTL ? "icon-directional" : ""}`} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{t(feature.titleKey)}</h3>
              <p className="text-muted-foreground leading-relaxed">{t(feature.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
