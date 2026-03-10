import { useState, useEffect } from "react";
import { BookOpen, RefreshCw, Share2, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CachedHadith {
  arabic: string;
  urdu: string;
  english: string;
  source: string;
  hadithNumber?: number;
  timestamp: number;
}

const CACHE_KEY = "nisab-daily-hadith-v2";
const CACHE_DURATION = 24 * 60 * 60 * 1000;

const fallbackHadiths: CachedHadith[] = [
  {
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    urdu: "اعمال کا دارومدار نیتوں پر ہے۔",
    english: "Actions are judged by intentions.",
    source: "Sahih al-Bukhari",
    hadithNumber: 1,
    timestamp: 0,
  },
  {
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    urdu: "مسلمان وہ ہے جس کی زبان اور ہاتھ سے دوسرے مسلمان محفوظ رہیں۔",
    english: "A Muslim is one from whose tongue and hand other Muslims are safe.",
    source: "Sahih al-Bukhari",
    hadithNumber: 10,
    timestamp: 0,
  },
  {
    arabic: "لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    urdu: "تم میں سے کوئی اس وقت تک مومن نہیں ہو سکتا جب تک اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔",
    english: "None of you truly believes until he loves for his brother what he loves for himself.",
    source: "Sahih al-Bukhari",
    hadithNumber: 13,
    timestamp: 0,
  },
  {
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    urdu: "جو شخص اللہ اور یوم آخرت پر ایمان رکھتا ہے اسے چاہیے کہ اچھی بات کہے یا خاموش رہے۔",
    english: "Whoever believes in Allah and the Last Day should speak good or remain silent.",
    source: "Sahih al-Bukhari",
    hadithNumber: 6018,
    timestamp: 0,
  },
  {
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    urdu: "تم میں سے بہترین وہ ہے جو قرآن سیکھے اور سکھائے۔",
    english: "The best of you are those who learn the Quran and teach it.",
    source: "Sahih al-Bukhari",
    hadithNumber: 5027,
    timestamp: 0,
  },
  {
    arabic: "الطُّهُورُ شَطْرُ الإِيمَانِ",
    urdu: "پاکیزگی ایمان کا آدھا حصہ ہے۔",
    english: "Cleanliness is half of faith.",
    source: "Sahih Muslim",
    hadithNumber: 223,
    timestamp: 0,
  },
];

// Islamic geometric star pattern SVG
const GeometricPattern = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.05" stroke="currentColor" strokeWidth="0.5">
      <polygon points="50,10 58,42 90,50 58,58 50,90 42,58 10,50 42,42" />
      <polygon points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45" />
      <circle cx="50" cy="50" r="15" />
      <circle cx="50" cy="50" r="25" />
      <line x1="35" y1="35" x2="65" y2="65" />
      <line x1="65" y1="35" x2="35" y2="65" />
      <line x1="50" y1="25" x2="50" y2="75" />
      <line x1="25" y1="50" x2="75" y2="50" />
    </g>
  </svg>
);

export function DailyHadithCard() {
  const { t, language } = useLanguage();
  const [hadith, setHadith] = useState<CachedHadith | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (!hadith) return;
    
    const shareText = `العربية:\n${hadith.arabic}\n\nاردو:\n${hadith.urdu}\n\nEnglish:\n"${hadith.english}"\n\n— ${hadith.source}${hadith.hadithNumber ? `, Hadith #${hadith.hadithNumber}` : ''}\n\nSource: Al-Hadith API`;
    
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      toast.success(language === "ar" ? "تم نسخ الحديث" : "Hadith copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy");
    }
  };

  const getRandomFallbackHadith = (): CachedHadith => {
    const randomIndex = Math.floor(Math.random() * fallbackHadiths.length);
    return { ...fallbackHadiths[randomIndex], timestamp: Date.now() };
  };

  const fetchHadith = async (forceRefresh = false) => {
    setLoading(true);

    if (!forceRefresh) {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsedCache: CachedHadith = JSON.parse(cached);
          const now = Date.now();
          if (now - parsedCache.timestamp < CACHE_DURATION) {
            setHadith(parsedCache);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.error("Error reading hadith cache:", e);
      }
    }

    const fallback = getRandomFallbackHadith();
    setHadith(fallback);
    localStorage.setItem(CACHE_KEY, JSON.stringify(fallback));
    setLoading(false);
  };

  useEffect(() => {
    fetchHadith();
  }, []);

  return (
    <div className="relative">
      {/* Card Container - Parchment theme */}
      <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-parchment dark:bg-card backdrop-blur-sm shadow-lg">
        
        {/* Geometric Star Pattern - Corners */}
        <GeometricPattern className="absolute -top-4 -left-4 w-32 h-32 text-accent" />
        <GeometricPattern className="absolute -top-4 -right-4 w-32 h-32 text-accent -scale-x-100" />
        <GeometricPattern className="absolute -bottom-4 -left-4 w-32 h-32 text-accent -scale-y-100" />
        <GeometricPattern className="absolute -bottom-4 -right-4 w-32 h-32 text-accent scale-[-1]" />

        {/* Inner Content */}
        <div className="relative px-8 py-8 md:px-12 md:py-10">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                <BookOpen className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {t("hadith.title")}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {t("hadith.dailyWisdom")}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                disabled={loading || !hadith}
                className="h-10 w-10 hover:bg-accent/10"
                aria-label={language === "ar" ? "مشاركة الحديث" : "Share this hadith"}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Share2 className="h-4 w-4 text-muted-foreground hover:text-accent" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => fetchHadith(true)}
                disabled={loading}
                className="h-10 w-10 hover:bg-accent/10"
                aria-label={language === "ar" ? "تحميل حديث جديد" : "Load new hadith"}
              >
                <RefreshCw className={`h-4 w-4 text-muted-foreground hover:text-accent ${loading ? "animate-spin" : ""}`} />
              </Button>
            </div>
          </div>

          {/* Hadith Content */}
          {loading ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="h-3 w-12 bg-accent/10 rounded animate-pulse" />
                <div className="h-8 w-full bg-accent/10 rounded animate-pulse" />
              </div>
              <div className="h-px bg-accent/10" />
              <div className="space-y-2">
                <div className="h-3 w-10 bg-accent/10 rounded animate-pulse" />
                <div className="h-10 w-full bg-accent/10 rounded animate-pulse" />
              </div>
              <div className="h-px bg-accent/10" />
              <div className="space-y-2">
                <div className="h-3 w-14 bg-accent/10 rounded animate-pulse" />
                <div className="h-6 w-full bg-accent/10 rounded animate-pulse" />
              </div>
            </div>
          ) : hadith ? (
            <div className="space-y-6">
              {/* Arabic Section */}
              <div className="text-right">
                <span className="inline-block text-[10px] uppercase tracking-wider text-accent/60 font-medium mb-2 px-2 py-0.5 bg-accent/5 rounded">
                  العربية
                </span>
                <p className="font-arabic text-xl md:text-2xl text-foreground font-medium">
                  {hadith.arabic}
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

              {/* Urdu Section */}
              <div className="text-right">
                <span className="inline-block text-[10px] uppercase tracking-wider text-accent/60 font-medium mb-2 px-2 py-0.5 bg-accent/5 rounded">
                  اردو
                </span>
                <p
                  className="font-urdu text-2xl md:text-3xl text-foreground"
                  dir="rtl"
                  style={{ lineHeight: 2.8 }}
                >
                  {hadith.urdu}
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

              {/* English Section */}
              <div className="text-left">
                <span className="inline-block text-[10px] uppercase tracking-wider text-accent/60 font-medium mb-2 px-2 py-0.5 bg-accent/5 rounded">
                  English
                </span>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground italic">
                  "{hadith.english}"
                </p>
              </div>

              {/* Source & Attribution Footer */}
              <div className="mt-8 pt-5 border-t border-accent/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1.5 rounded-full">
                      {t("hadith.source")}
                    </span>
                    <span className="text-sm text-foreground font-medium">
                      {hadith.source}{hadith.hadithNumber ? `, Hadith #${hadith.hadithNumber}` : ''}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-xs font-medium text-accent">
                    Al-Hadith API
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
