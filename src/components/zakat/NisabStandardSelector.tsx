import { useLanguage } from "@/contexts/LanguageContext";

interface NisabStandardSelectorProps {
  value: "gold" | "silver";
  onChange: (value: "gold" | "silver") => void;
}

export function NisabStandardSelector({ value, onChange }: NisabStandardSelectorProps) {
  const { t } = useLanguage();

  return (
    <div className="flex w-full rounded-xl bg-muted/50 p-1.5">
      <button
        type="button"
        onClick={() => onChange("gold")}
        className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-3 px-4 text-sm font-medium transition-all duration-200 ${
          value === "gold"
            ? "bg-card shadow-md text-accent border border-accent/20"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <span className="text-yellow-500">●</span>
        <span>{t("zakat.gold")}</span>
        <span className="text-xs text-muted-foreground">(87.48g)</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("silver")}
        className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-3 px-4 text-sm font-medium transition-all duration-200 ${
          value === "silver"
            ? "bg-card shadow-md text-accent border border-accent/20"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <span className="text-slate-400">●</span>
        <span>{t("zakat.silver")}</span>
        <span className="text-xs text-muted-foreground">(612.36g)</span>
      </button>
    </div>
  );
}
