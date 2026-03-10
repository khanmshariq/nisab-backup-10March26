import { useState, useCallback, memo } from "react";
import { motion } from "framer-motion";
import { Utensils, Calendar, Users, Calculator, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useDebouncedCallback } from "@/hooks/useDebouncedValue";

type CompensationType = "fidya" | "kaffarah";

interface CompensationResult {
  type: CompensationType;
  numFasts: number;
  costPerFast: number;
  totalAmount: number;
  peopleToFeed: number;
}

export function FidyaKaffarahCalculator() {
  const { currency } = useCurrency();
  const { language } = useLanguage();
  
  const [compensationType, setCompensationType] = useState<CompensationType>("fidya");
  const [missedFasts, setMissedFasts] = useState("1");
  const [brokenFasts, setBrokenFasts] = useState("1");
  const [mealCost, setMealCost] = useState("");
  const [result, setResult] = useState<CompensationResult | null>(null);

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 2,
    }).format(amount);
  }, [currency.code, language]);

  // Debounced state setters to reduce INP - 300ms delay
  const debouncedSetMissedFasts = useDebouncedCallback((value: string) => {
    setMissedFasts(value);
    setResult(null);
  }, 300);

  const debouncedSetBrokenFasts = useDebouncedCallback((value: string) => {
    setBrokenFasts(value);
    setResult(null);
  }, 300);

  const debouncedSetMealCost = useDebouncedCallback((value: string) => {
    setMealCost(value);
    setResult(null);
  }, 300);

  const calculateCompensation = () => {
    const cost = parseFloat(mealCost) || 0;
    
    if (compensationType === "fidya") {
      // Fidya: 2 meals per missed fast (feed 1 person per day)
      const numFasts = parseInt(missedFasts) || 1;
      const costPerFast = cost * 2; // Two meals per day
      const totalAmount = costPerFast * numFasts;
      const peopleToFeed = numFasts;

      setResult({
        type: "fidya",
        numFasts,
        costPerFast,
        totalAmount,
        peopleToFeed,
      });
    } else {
      // Kaffarah: Feed 60 people per deliberately broken fast
      const numFasts = parseInt(brokenFasts) || 1;
      const costPerFast = cost * 60; // Feed 60 people
      const totalAmount = costPerFast * numFasts;
      const peopleToFeed = 60 * numFasts;

      setResult({
        type: "kaffarah",
        numFasts,
        costPerFast,
        totalAmount,
        peopleToFeed,
      });
    }
  };

  return (
    <Card className="border-accent/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Utensils className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-black text-primary">
              {language === "ar" ? "حاسبة الفدية والكفارة" : "Fidya & Kaffarah Calculator"}
            </CardTitle>
            <CardDescription>
              {language === "ar" 
                ? "احسب التعويض عن الصيام الفائت"
                : "Calculate compensation for missed fasts"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Info Box */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 space-y-2">
          <div className="flex items-start gap-2">
            <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">
                {language === "ar" ? "الفدية مقابل الكفارة" : "Fidya vs Kaffarah"}
              </p>
              <p>
                <strong>{language === "ar" ? "الفدية:" : "Fidya:"}</strong>{" "}
                {language === "ar"
                  ? "لمن لا يستطيع الصيام بسبب الشيخوخة أو المرض المزمن - إطعام شخص فقير لكل يوم فائت."
                  : "For those who cannot fast due to old age or chronic illness - feed one poor person per missed fast."}
              </p>
              <p className="mt-1">
                <strong>{language === "ar" ? "الكفارة:" : "Kaffarah:"}</strong>{" "}
                {language === "ar"
                  ? "لكسر الصيام عمداً بدون عذر شرعي - صيام 60 يوماً متتالياً أو إطعام 60 فقيراً."
                  : "For deliberately breaking fast without valid reason - fast 60 consecutive days or feed 60 poor people."}
              </p>
            </div>
          </div>
        </div>

        {/* Compensation Type - Segmented Control */}
        <div className="space-y-3">
          <Label>
            {language === "ar" ? "نوع التعويض" : "Compensation Type"}
          </Label>
          <div className="bg-muted/50 p-1 rounded-xl flex gap-1">
            <button
              type="button"
              onClick={() => {
                setCompensationType("fidya");
                setResult(null);
              }}
              className={`flex-1 py-4 px-4 rounded-lg text-sm font-medium transition-all ${
                compensationType === "fidya"
                  ? "bg-card shadow-md text-accent border border-accent/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="font-semibold">
                {language === "ar" ? "الفدية" : "Fidya"}
              </div>
              <div className="text-xs mt-1 opacity-70">
                {language === "ar" ? "غير قادر على الصيام" : "Unable to Fast"}
              </div>
            </button>
            <button
              type="button"
              onClick={() => {
                setCompensationType("kaffarah");
                setResult(null);
              }}
              className={`flex-1 py-4 px-4 rounded-lg text-sm font-medium transition-all ${
                compensationType === "kaffarah"
                  ? "bg-card shadow-md text-accent border border-accent/20"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="font-semibold">
                {language === "ar" ? "الكفارة" : "Kaffarah"}
              </div>
              <div className="text-xs mt-1 opacity-70">
                {language === "ar" ? "إفطار متعمد" : "Deliberately Broken"}
              </div>
            </button>
          </div>
        </div>

        {/* Number of Fasts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {compensationType === "fidya" ? (
            <div className="space-y-2">
              <Label htmlFor="missed-fasts" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "عدد أيام الصيام الفائتة" : "Number of Missed Fasts"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  #
                </span>
                <Input
                  id="missed-fasts"
                  type="number"
                  min="1"
                  placeholder="1"
                  defaultValue={missedFasts}
                  onChange={(e) => debouncedSetMissedFasts(e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="broken-fasts" className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "عدد أيام الإفطار المتعمد" : "Number of Deliberately Broken Fasts"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  #
                </span>
                <Input
                  id="broken-fasts"
                  type="number"
                  min="1"
                  placeholder="1"
                  defaultValue={brokenFasts}
                  onChange={(e) => debouncedSetBrokenFasts(e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="meal-cost" className="flex items-center gap-2">
              <Utensils className="h-4 w-4 text-muted-foreground" />
              {language === "ar" ? "تكلفة الوجبة الواحدة" : "Cost of One Meal"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {currency.symbol}
              </span>
              <Input
                id="meal-cost"
                type="number"
                placeholder="5.00"
                defaultValue={mealCost}
                onChange={(e) => debouncedSetMealCost(e.target.value)}
                className="pl-10"
                dir="ltr"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {language === "ar" 
                ? "متوسط تكلفة وجبة واحدة في منطقتك"
                : "Average cost of one meal in your area"}
            </p>
          </div>
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateCompensation} 
          className="btn-accent w-full h-12"
          size="lg"
          disabled={!mealCost}
        >
          <Calculator className="mr-2 h-5 w-5" />
          {language === "ar" 
            ? `احسب ${compensationType === "fidya" ? "الفدية" : "الكفارة"}`
            : `Calculate ${compensationType === "fidya" ? "Fidya" : "Kaffarah"}`}
        </Button>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20"
          >
            <h4 className="text-lg font-semibold text-primary mb-4 text-center">
              {result.type === "fidya"
                ? (language === "ar" ? "مبلغ الفدية الخاص بك" : "Your Fidya Amount")
                : (language === "ar" ? "مبلغ الكفارة الخاص بك" : "Your Kaffarah Amount")}
            </h4>
            
            <div className="text-center mb-4">
              <span className="text-4xl font-black text-primary">
                {formatCurrency(result.totalAmount)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "التكلفة لكل يوم" : "Cost Per Fast"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.costPerFast)}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "عدد الأيام" : "Number of Fasts"}
                </p>
                <p className="font-semibold text-foreground">
                  {result.numFasts}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground flex items-center justify-center gap-1">
                  <Users className="h-3 w-3" />
                  {language === "ar" ? "عدد المطعمين" : "People to Feed"}
                </p>
                <p className="font-semibold text-foreground">
                  {result.peopleToFeed}
                </p>
              </div>
            </div>

            {result.type === "fidya" && (
              <div className="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
                <p className="text-sm text-accent text-center">
                  {language === "ar"
                    ? "💡 الفدية = وجبتان في اليوم لكل يوم صيام فائت"
                    : "💡 Fidya = 2 meals per day for each missed fast"}
                </p>
              </div>
            )}

            {result.type === "kaffarah" && (
              <div className="mt-4 p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive text-center">
                  {language === "ar"
                    ? "⚠️ الكفارة = إطعام 60 شخصاً لكل يوم إفطار متعمد"
                    : "⚠️ Kaffarah = Feed 60 people per deliberately broken fast"}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
