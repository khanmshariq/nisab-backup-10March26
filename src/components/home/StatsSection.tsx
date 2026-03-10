import { Users, Calculator, Globe, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function StatsSection() {
  const { t } = useLanguage();

  const stats = [
    { labelKey: "stats.calculations", value: "50K+", icon: Calculator },
    { labelKey: "stats.countries", value: "120+", icon: Globe },
    { labelKey: "stats.activeUsers", value: "10K+", icon: Users },
    { labelKey: "stats.userRating", value: "4.9", icon: Star },
  ];

  return (
    <section className="py-16 border-y border-border">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.labelKey} className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="font-display text-3xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
