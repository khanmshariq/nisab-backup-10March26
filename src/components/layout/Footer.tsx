import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 transition-transform duration-200 hover:scale-105">
              <div className="relative flex h-9 w-9 items-center justify-center">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-9 w-9">
                  <defs>
                    <linearGradient id="footerGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F4D03F" />
                      <stop offset="50%" stopColor="#D4A853" />
                      <stop offset="100%" stopColor="#C9A227" />
                    </linearGradient>
                  </defs>
                  <g transform="translate(20, 20)">
                    <polygon points="0,-14 14,0 0,14 -14,0" fill="none" stroke="url(#footerGoldGradient)" strokeWidth="2" />
                    <polygon points="-10,-10 10,-10 10,10 -10,10" fill="none" stroke="url(#footerGoldGradient)" strokeWidth="2" />
                    <circle cx="0" cy="-14" r="1.5" fill="url(#footerGoldGradient)" />
                    <circle cx="14" cy="0" r="1.5" fill="url(#footerGoldGradient)" />
                    <circle cx="0" cy="14" r="1.5" fill="url(#footerGoldGradient)" />
                    <circle cx="-14" cy="0" r="1.5" fill="url(#footerGoldGradient)" />
                  </g>
                  <text x="20" y="26" textAnchor="middle" className="fill-primary" style={{ fontSize: '16px', fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>N</text>
                </svg>
              </div>
              <span className="font-sans text-xl tracking-tight">
                <span className="font-semibold text-emerald-900 dark:text-emerald-100">Nisab</span>
                <span className="font-normal text-accent">.ai</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">{t("footer.brandDesc")}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-base font-semibold text-foreground">{t("footer.nav.title")}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.nav.home")}</Link></li>
              <li><a href="/#how-it-works" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.nav.howItWorks")}</a></li>
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.nav.aboutUs")}</Link></li>
              <li><Link to="/guides" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.nav.guides")}</Link></li>
              <li><Link to="/blog" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.nav.blog")}</Link></li>
            </ul>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="font-display text-base font-semibold text-foreground">{t("footer.calculators")}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/zakat" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("features.zakat.title")}</Link></li>
              <li><Link to="/investment" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("features.investment.title")}</Link></li>
              <li><Link to="/salary" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("features.salary.title")}</Link></li>
              <li><Link to="/prayer-times" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("features.prayer.title")}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display text-base font-semibold text-foreground">{t("footer.legal")}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.about")}</Link></li>
              <li><Link to="/contact" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.contact")}</Link></li>
              <li><Link to="/privacy" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.privacy")}</Link></li>
              <li><Link to="/terms" className="text-sm text-muted-foreground hover:text-accent transition-colors">{t("footer.terms")}</Link></li>
            </ul>
          </div>
        </div>

        {/* Data Attribution */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground flex-wrap">
          <span>{t("footer.dataBy")}</span>
          <a href="https://twelvedata.com" target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">Twelve Data</a>
          <span className="text-muted-foreground/50">•</span>
          <span>{t("hadith.dataBy")}</span>
          <a href="https://alhadith.app" target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">Al-Hadith API</a>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 rounded-lg bg-muted/50 p-4">
          <p className="text-xs text-muted-foreground">
            <strong>{t("footer.disclaimerTitle")}</strong> {t("footer.disclaimer")}
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nisab.ai. {t("footer.copyright")}</p>
            <p className="text-xs text-muted-foreground/70">{t("footer.footerSummary")}</p>
          </div>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            {t("footer.madeWith")} <Heart className="h-4 w-4 text-destructive" /> {t("footer.forUmmah")}
          </p>
        </div>
      </div>
    </footer>
  );
}
