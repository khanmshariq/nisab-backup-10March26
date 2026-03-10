import { TrendingUp, Heart, Coins, ChevronRight, ChevronLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

export function LatestGuidesSection() {
  const { t, isRTL } = useLanguage();
  const DirectionalChevron = isRTL ? ChevronLeft : ChevronRight;

  const guides = [
    { titleKey: "guides.zakatStocks.title", descKey: "guides.zakatStocks.desc", icon: TrendingUp, guideId: "zakat-stocks" },
    { titleKey: "guides.halalKids.title", descKey: "guides.halalKids.desc", icon: Heart, guideId: "halal-kids" },
    { titleKey: "guides.preciousMetals.title", descKey: "guides.preciousMetals.desc", icon: Coins, guideId: "precious-metals" },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <BookOpen className="h-4 w-4" />
            {t("home.latestGuides.badge")}
          </div>
          <h2 className="font-display text-3xl font-black text-foreground md:text-4xl">
            {t("home.latestGuides.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("home.latestGuides.subtitle")}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link key={guide.guideId} to={`/guides?article=${guide.guideId}`} className="card-elevated p-6 flex flex-col h-full hover:shadow-lg transition-shadow group block">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors mb-4">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                  {t(guide.titleKey)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {t(guide.descKey)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                  {t("home.latestGuides.readGuide")} <DirectionalChevron className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
