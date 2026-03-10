import React from 'react';
import { useLanguage } from "@/contexts/LanguageContext";

export const ZakatGuide = () => {
  const { t, language, isRTL } = useLanguage();

  return (
    <div className={`mt-16 border-t border-accent/20 pt-16 max-w-4xl mx-auto px-4 ${isRTL ? "text-right font-arabic" : "text-left"}`}>
      <h2 className="text-3xl font-black text-foreground mb-8 uppercase tracking-tight">
        {t("zakat.guide.title")}
      </h2>
      
      <div className="prose prose-slate max-w-none space-y-8 text-muted-foreground leading-relaxed">
        <section>
          <h3 className="text-xl font-bold text-foreground mb-4">
            {t("zakat.guide.understanding.title")}
          </h3>
          <p>{t("zakat.guide.understanding.content")}</p>
        </section>

        <section className="bg-accent/5 p-6 rounded-2xl border border-accent/20">
          <h3 className="text-xl font-bold text-foreground mb-4">
            {t("zakat.guide.nisabStandards.title")}
          </h3>
          <ul className={`list-disc ${isRTL ? "pr-5" : "pl-5"} space-y-2`}>
            <li><strong>{t("zakat.guide.nisabStandards.gold")}</strong></li>
            <li><strong>{t("zakat.guide.nisabStandards.silver")}</strong></li>
          </ul>
          <p className="mt-4 text-sm italic">
            {t("zakat.guide.nisabStandards.note")}
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-foreground mb-4">
            {t("zakat.guide.zakatableAssets.title")}
          </h3>
          <p>{t("zakat.guide.zakatableAssets.intro")}</p>
          <ul className={`list-disc ${isRTL ? "pr-5" : "pl-5"} space-y-2`}>
            <li>{t("zakat.guide.zakatableAssets.cash")}</li>
            <li>{t("zakat.guide.zakatableAssets.goldSilver")}</li>
            <li>{t("zakat.guide.zakatableAssets.stocks")}</li>
            <li>{t("zakat.guide.zakatableAssets.business")}</li>
          </ul>
        </section>
      </div>
    </div>
  );
};
