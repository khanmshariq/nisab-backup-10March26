import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/contexts/LanguageContext";

interface PrayerTime {
  name: string;
  time: string;
  arabicName: string;
}

interface PrayerTimesDisplayProps {
  prayerTimes: PrayerTime[];
  loading: boolean;
  currentPrayer: string;
}

export function PrayerTimesDisplay({ prayerTimes, loading, currentPrayer }: PrayerTimesDisplayProps) {
  const { t, language } = useLanguage();

  // Get localized prayer name
  const getPrayerName = (name: string) => {
    const key = `prayer.${name.toLowerCase()}` as const;
    return t(key);
  };

  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        {t("prayer.todayTimes")}
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-lg bg-muted p-4">
                <Skeleton className="h-5 w-20 mb-2" />
                <Skeleton className="h-8 w-16" />
              </div>
            ))
          : prayerTimes.map((prayer) => (
              <div
                key={prayer.name}
                className={`rounded-lg p-4 transition-colors ${
                  prayer.name === currentPrayer
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted hover:bg-muted/80"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm font-medium ${
                    prayer.name === currentPrayer ? "text-accent-foreground" : "text-muted-foreground"
                  }`}>
                    {getPrayerName(prayer.name)}
                  </span>
                  <span className={`text-sm ${
                    prayer.name === currentPrayer ? "text-accent-foreground/80" : "text-muted-foreground"
                  }`}>
                    {language === "ar" ? prayer.arabicName : ""}
                  </span>
                </div>
                <div className={`font-display text-2xl font-bold ${
                  prayer.name === currentPrayer ? "text-accent-foreground" : "text-foreground"
                }`}>
                  {prayer.time}
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
