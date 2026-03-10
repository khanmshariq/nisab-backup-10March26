import { ExternalLink } from "lucide-react";
import { officialResources } from "@/data/officialResources";
import { useLanguage } from "@/contexts/LanguageContext";

export function OfficialResources() {
  const { t } = useLanguage();

  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        {t("zakat.officialResources.title")}
      </h3>
      
      <ul className="space-y-3">
        {officialResources.map((resource) => (
          <li key={resource.country}>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 text-sm text-muted-foreground hover:text-accent transition-colors group"
            >
              <div>
                <span className="font-medium text-foreground">{resource.country}</span>
                <span className="mx-2">—</span>
                <span>{resource.name}</span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </a>
          </li>
        ))}
      </ul>

      {/* Disclaimer */}
      <p className="mt-6 text-xs text-muted-foreground/70 leading-relaxed">
        {t("zakat.officialResources.disclaimer")}
      </p>
    </div>
  );
}
