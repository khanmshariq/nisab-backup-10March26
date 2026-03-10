import { useLanguage } from "@/contexts/LanguageContext";

export function HowItWorksSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section id="how-it-works" className="py-16 md:py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
            {t("howItWorks.title")}
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p>{t("howItWorks.intro")}</p>
            <div>
              <p className="font-semibold text-foreground mb-3">{t("howItWorks.stepsTitle")}</p>
              <ol className={`list-decimal space-y-3 ${isRTL ? "list-inside" : "list-inside ms-1"}`}>
                <li>
                  <strong className="text-foreground">{t("howItWorks.step1.label")}</strong>{" "}
                  {t("howItWorks.step1.text")}
                </li>
                <li>
                  <strong className="text-foreground">{t("howItWorks.step2.label")}</strong>{" "}
                  {t("howItWorks.step2.text")}
                </li>
                <li>
                  <strong className="text-foreground">{t("howItWorks.step3.label")}</strong>{" "}
                  {t("howItWorks.step3.text")}
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
