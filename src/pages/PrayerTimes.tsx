import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { PrayerTimesDisplay } from "@/components/prayer/PrayerTimesDisplay";
import { HijriDate } from "@/components/prayer/HijriDate";
import { QiblaCompass } from "@/components/prayer/QiblaCompass";
import { Clock, MapPin, Search, Loader2, MapPinOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";

interface PrayerTime {
  name: string;
  time: string;
  arabicName: string;
}

interface Location {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

const PRAYER_NAMES: Record<string, string> = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

export default function PrayerTimes() {
  const [location, setLocation] = useState<Location | null>(null);
  const [searchCity, setSearchCity] = useState("");
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [loading, setLoading] = useState(true);
  const [geoLoading, setGeoLoading] = useState(false);
  const [currentPrayer, setCurrentPrayer] = useState<string>("");
  const [nextPrayer, setNextPrayer] = useState<{ name: string; countdown: string }>({
    name: "",
    countdown: "",
  });
  const [locationDenied, setLocationDenied] = useState(false);

  const { t, isRTL } = useLanguage();

  // Calculate current and next prayer based on times
  const calculateCurrentAndNextPrayer = useCallback((times: PrayerTime[]) => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let current = "";
    let next = { name: "", countdown: "" };

    for (let i = 0; i < times.length; i++) {
      const [hours, minutes] = times[i].time.split(":").map(Number);
      const prayerMinutes = hours * 60 + minutes;

      if (currentMinutes < prayerMinutes) {
        next = {
          name: times[i].name,
          countdown: formatCountdown(prayerMinutes - currentMinutes),
        };
        current = i > 0 ? times[i - 1].name : times[times.length - 1].name;
        break;
      }
    }

    // If no next prayer found, it's after Isha
    if (!next.name && times.length > 0) {
      current = times[times.length - 1].name;
      const [fajrHours, fajrMinutes] = times[0].time.split(":").map(Number);
      const fajrTotalMinutes = (24 - now.getHours()) * 60 - now.getMinutes() + fajrHours * 60 + fajrMinutes;
      next = { name: times[0].name, countdown: formatCountdown(fajrTotalMinutes) };
    }

    setCurrentPrayer(current);
    setNextPrayer(next);
  }, []);

  const formatCountdown = (minutes: number): string => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  // Fetch prayer times from Aladhan API
  const fetchPrayerTimes = useCallback(async (lat: number, lng: number, cityName: string, countryName: string) => {
    setLoading(true);
    try {
      const today = new Date();
      const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
      
      const response = await fetch(
        `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=2`
      );
      
      if (!response.ok) throw new Error("Failed to fetch prayer times");
      
      const data = await response.json();
      const timings = data.data.timings;

      const times: PrayerTime[] = [
        { name: "Fajr", time: timings.Fajr, arabicName: PRAYER_NAMES.Fajr },
        { name: "Sunrise", time: timings.Sunrise, arabicName: PRAYER_NAMES.Sunrise },
        { name: "Dhuhr", time: timings.Dhuhr, arabicName: PRAYER_NAMES.Dhuhr },
        { name: "Asr", time: timings.Asr, arabicName: PRAYER_NAMES.Asr },
        { name: "Maghrib", time: timings.Maghrib, arabicName: PRAYER_NAMES.Maghrib },
        { name: "Isha", time: timings.Isha, arabicName: PRAYER_NAMES.Isha },
      ];

      setLocation({ city: cityName, country: countryName, latitude: lat, longitude: lng });
      setPrayerTimes(times);
      calculateCurrentAndNextPrayer(times);
    } catch (error) {
      console.error("Error fetching prayer times:", error);
      toast.error("Failed to fetch prayer times. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [calculateCurrentAndNextPrayer]);

  // Request geolocation on mount
  useEffect(() => {
    const requestGeolocation = () => {
      if (!navigator.geolocation) {
        setLocationDenied(true);
        setLoading(false);
        return;
      }

      setGeoLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          // Reverse geocode to get city name
          try {
            const geoResponse = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );
            const geoData = await geoResponse.json();
            const cityName = geoData.city || geoData.locality || "Your Location";
            const countryName = geoData.countryName || "";
            
            await fetchPrayerTimes(latitude, longitude, cityName, countryName);
          } catch {
            await fetchPrayerTimes(latitude, longitude, "Your Location", "");
          }
          setGeoLoading(false);
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocationDenied(true);
          setLoading(false);
          setGeoLoading(false);
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    };

    requestGeolocation();
  }, [fetchPrayerTimes]);

  // Search city using geocoding
  const handleSearch = async () => {
    if (!searchCity.trim()) return;
    
    setLoading(true);
    try {
      // Use OpenStreetMap Nominatim for geocoding
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchCity)}&format=json&limit=1`
      );
      const data = await response.json();
      
      if (data.length === 0) {
        toast.error("City not found. Please try another search.");
        setLoading(false);
        return;
      }

      const { lat, lon, display_name } = data[0];
      const parts = display_name.split(", ");
      const cityName = parts[0];
      const countryName = parts[parts.length - 1];
      
      await fetchPrayerTimes(parseFloat(lat), parseFloat(lon), cityName, countryName);
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Failed to search city. Please try again.");
      setLoading(false);
    }
  };

  // Get localized prayer name
  const getPrayerName = (name: string) => {
    const key = `prayer.${name.toLowerCase()}` as const;
    return t(key);
  };

  return (
    <Layout>
      <Helmet>
        <title>{t("prayer.title")} | Nisab.ai</title>
        <meta name="description" content="Get accurate daily prayer times (Salah) and Qibla direction for your location. Stay connected with our precise 2026 Islamic prayer schedule." />
        <link rel="canonical" href="https://nisab.ai/prayer-times" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="Prayer Times & Qibla Direction | Nisab.ai" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/prayer-times" />
        <meta property="og:description" content="Get accurate daily prayer times (Salah) and Qibla direction for your location. Stay connected with our precise 2026 Islamic prayer schedule." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Prayer Times & Qibla Direction | Nisab.ai" />
        <meta name="twitter:description" content="Get accurate daily prayer times (Salah) and Qibla direction for your location. Stay connected with our precise 2026 Islamic prayer schedule." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Clock className="h-4 w-4" />
              {t("prayer.badge")}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {t("prayer.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("prayer.subtitle")}
            </p>
          </motion.div>

          {/* Location Status */}
          {geoLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 flex items-center justify-center gap-2 text-muted-foreground"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t("prayer.detectingLocation")}</span>
            </motion.div>
          )}

          {locationDenied && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 flex items-center justify-center gap-2 text-amber-600 dark:text-amber-500"
            >
              <MapPinOff className="h-4 w-4" />
              <span>{t("prayer.locationDenied")}</span>
            </motion.div>
          )}

          {/* Location Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <div className="relative w-full max-w-md">
              <Search className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground`} />
              <Input
                placeholder={t("prayer.searchPlaceholder")}
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className={`h-12 ${isRTL ? "pr-12 pl-4" : "pl-12 pr-4"}`}
              />
            </div>
            <Button onClick={handleSearch} className="btn-accent h-12 px-6" disabled={loading}>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin me-2" />
              ) : (
                <MapPin className="h-4 w-4 me-2" />
              )}
              {t("prayer.findLocation")}
            </Button>
          </motion.div>

          {/* Current Location */}
          {location && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8 text-center"
            >
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{location.city}{location.country ? `, ${location.country}` : ""}</span>
              </div>
            </motion.div>
          )}

          <h2 className="text-2xl font-semibold text-foreground mb-6">Accurate Salah Schedule &amp; Islamic Insights</h2>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current & Next Prayer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card-elevated p-6 md:p-8"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  {/* Current Prayer */}
                  <div className="rounded-xl bg-accent/10 p-6 text-center">
                    <div className="text-sm font-medium text-accent">{t("prayer.currentPrayer")}</div>
                    {loading ? (
                      <>
                        <Skeleton className="h-10 w-32 mx-auto mt-2" />
                        <Skeleton className="h-6 w-24 mx-auto mt-2" />
                      </>
                    ) : (
                      <>
                        <div className="mt-2 font-display text-4xl font-bold text-foreground">
                          {currentPrayer ? getPrayerName(currentPrayer) : "—"}
                        </div>
                        <div className="mt-1 text-lg text-muted-foreground">
                          {prayerTimes.find(p => p.name === currentPrayer)?.time || ""}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Next Prayer */}
                  <div className="rounded-xl bg-muted p-6 text-center">
                    <div className="text-sm font-medium text-muted-foreground">{t("prayer.nextPrayer")}</div>
                    {loading ? (
                      <>
                        <Skeleton className="h-10 w-32 mx-auto mt-2" />
                        <Skeleton className="h-6 w-24 mx-auto mt-2" />
                      </>
                    ) : (
                      <>
                        <div className="mt-2 font-display text-4xl font-bold text-foreground">
                          {nextPrayer.name ? getPrayerName(nextPrayer.name) : "—"}
                        </div>
                        <div className="mt-1 text-lg text-accent font-medium">
                          {nextPrayer.countdown ? `${t("prayer.inTime")} ${nextPrayer.countdown}` : ""}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* All Prayer Times */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <PrayerTimesDisplay 
                  prayerTimes={prayerTimes} 
                  loading={loading}
                  currentPrayer={currentPrayer}
                />
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Hijri Date */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <HijriDate />
              </motion.div>

              {/* Qibla Direction */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <QiblaCompass />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
