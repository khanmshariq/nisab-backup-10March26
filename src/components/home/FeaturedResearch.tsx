import { BookOpen, ArrowRight, ArrowLeft, TrendingUp, History, Coins } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

export function FeaturedResearch() {
  const { t, isRTL } = useLanguage();
  const DirectionalArrow = isRTL ? ArrowLeft : ArrowRight;

  const featuredGuides = [
    { id: "zakat-stocks", titleKey: "guides.zakatStocks.title", icon: TrendingUp, descKey: "guides.zakatStocks.desc" },
    { id: "history-nisab", titleKey: "guides.history.title", icon: History, descKey: "guides.history.desc" },
    { id: "wealth-purification", titleKey: "guides.purification.title", icon: Coins, descKey: "guides.purification.desc" },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
            <BookOpen className="h-4 w-4" />
            {t("home.featuredResearch.badge")}
          </div>
          <h2 className="font-display text-3xl font-black text-foreground md:text-4xl">
            {t("home.featuredResearch.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("home.featuredResearch.subtitle")}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredGuides.map((guide) => {
            const Icon = guide.icon;
            return (
              <article key={guide.id} className="card-elevated p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-foreground">{t(guide.titleKey)}</h3>
                </div>
                <p className="text-sm text-muted-foreground flex-1 line-clamp-4">{t(guide.descKey)}</p>
                <Link
                  to={`/guides?article=${guide.id}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                  aria-label={`${t("guides.readGuide")} - ${t(guide.titleKey)}`}
                >
                  {t("guides.readGuide")}
                  <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <Link to="/guides" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors">
            {t("home.featuredResearch.viewAll")}
            <DirectionalArrow className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
