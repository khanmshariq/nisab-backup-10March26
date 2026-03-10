import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function CTASection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20">
      <div className="container">
        <div
          className="relative overflow-hidden rounded-2xl p-8 md:p-12"
          style={{ background: "var(--gradient-hero)" }}
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
          
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              {t("cta.title")}
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              {t("cta.subtitle")}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 h-12 px-8 text-base">
                <Link to="/zakat">
                  {t("cta.button")}
                  <ArrowRight className={`h-5 w-5 ${isRTL ? "me-2 icon-directional" : "ms-2"}`} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
