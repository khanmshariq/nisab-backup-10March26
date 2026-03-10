import { useState, useCallback, memo } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Wheat, Scale, Calculator } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useDebouncedCallback } from "@/hooks/useDebouncedValue";
type FoodType = "wheat" | "rice" | "barley" | "dates" | "raisins";

interface FitrResult {
  perPerson: number;
  totalAmount: number;
  totalWeight: number;
  members: number;
}

const DEFAULT_SAA_WEIGHT = 2.5; // kg

// Memoized food option button to prevent re-renders
const FoodOptionButton = memo(function FoodOptionButton({ 
  option, 
  isSelected, 
  onClick 
}: { 
  option: { value: FoodType; label: string; icon: string }; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-3 rounded-lg border text-center transition-all ${
        isSelected
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-background border-border hover:border-primary/50"
      }`}
    >
      <div className="text-xl mb-1">{option.icon}</div>
      <div className="text-xs font-medium">{option.label}</div>
    </button>
  );
});

export function ZakatAlFitrCalculator() {
  const { currency } = useCurrency();
  const { language } = useLanguage();
  
  const [familyMembers, setFamilyMembers] = useState("1");
  const [foodType, setFoodType] = useState<FoodType>("wheat");
  const [pricePerKg, setPricePerKg] = useState("");
  const [saaWeight, setSaaWeight] = useState(DEFAULT_SAA_WEIGHT.toString());
  const [result, setResult] = useState<FitrResult | null>(null);

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 2,
    }).format(amount);
  }, [currency.code, language]);

  // Debounced state setters to reduce INP - 300ms delay
  const debouncedSetFamilyMembers = useDebouncedCallback((value: string) => {
    setFamilyMembers(value);
    setResult(null);
  }, 300);

  const debouncedSetPricePerKg = useDebouncedCallback((value: string) => {
    setPricePerKg(value);
    setResult(null);
  }, 300);

  const debouncedSetSaaWeight = useDebouncedCallback((value: string) => {
    setSaaWeight(value);
    setResult(null);
  }, 300);

  const calculateZakat = useCallback(() => {
    const members = parseInt(familyMembers) || 1;
    const price = parseFloat(pricePerKg) || 0;
    const weight = parseFloat(saaWeight) || DEFAULT_SAA_WEIGHT;

    const perPerson = weight * price;
    const totalAmount = perPerson * members;
    const totalWeight = weight * members;

    setResult({
      perPerson,
      totalAmount,
      totalWeight,
      members,
    });
  }, [familyMembers, pricePerKg, saaWeight]);

  const foodOptions = [
    { value: "wheat" as FoodType, label: language === "ar" ? "قمح" : "Wheat", icon: "🌾" },
    { value: "rice" as FoodType, label: language === "ar" ? "أرز" : "Rice", icon: "🍚" },
    { value: "barley" as FoodType, label: language === "ar" ? "شعير" : "Barley", icon: "🌿" },
    { value: "dates" as FoodType, label: language === "ar" ? "تمر" : "Dates", icon: "🌴" },
    { value: "raisins" as FoodType, label: language === "ar" ? "زبيب" : "Raisins", icon: "🍇" },
  ];

  return (
    <Card className="border-accent/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Heart className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-black text-primary">
              {language === "ar" ? "زكاة الفطر (الفطرة)" : "Zakat al-Fitr (Fitrana)"}
            </CardTitle>
            <CardDescription>
              {language === "ar" 
                ? "احسب زكاة الفطر قبل عيد الفطر"
                : "Calculate your Zakat al-Fitr before Eid ul-Fitr"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Info Box */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === "ar"
              ? "زكاة الفطر واجبة على كل مسلم لديه طعام يزيد عن حاجته. يجب دفعها قبل صلاة العيد. المقدار صاع واحد (حوالي 2.5-3 كجم) من الطعام الأساسي لكل شخص."
              : "Zakat al-Fitr is obligatory on every Muslim who has food exceeding their needs. It should be paid before Eid prayer. The amount is 1 Sa' (approximately 2.5-3 kg) of staple food per person."}
          </p>
        </div>

        {/* Family Members */}
        <div className="space-y-2">
          <Label htmlFor="family-members" className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            {language === "ar" ? "عدد أفراد الأسرة" : "Number of Family Members"}
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              #
            </span>
            <Input
              id="family-members"
              type="number"
              min="1"
              placeholder="1"
              defaultValue={familyMembers}
              onChange={(e) => debouncedSetFamilyMembers(e.target.value)}
              className="pl-10"
              dir="ltr"
            />
          </div>
        </div>

        {/* Staple Food Type - Segmented Control */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Wheat className="h-4 w-4 text-muted-foreground" />
            {language === "ar" ? "نوع الطعام الأساسي" : "Staple Food Type"}
          </Label>
          <div className="grid grid-cols-5 gap-2">
            {foodOptions.map((option) => (
              <FoodOptionButton
                key={option.value}
                option={option}
                isSelected={foodType === option.value}
                onClick={() => {
                  setFoodType(option.value);
                  setResult(null);
                }}
              />
            ))}
          </div>
        </div>

        {/* Price and Sa' Weight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="food-price">
              {language === "ar" ? "سعر الكيلو من الطعام المختار" : "Price per kg of Selected Food"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {currency.symbol}
              </span>
              <Input
                id="food-price"
                type="number"
                placeholder="2.00"
                defaultValue={pricePerKg}
                onChange={(e) => debouncedSetPricePerKg(e.target.value)}
                className="pl-10"
                dir="ltr"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="saa-weight" className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-muted-foreground" />
              {language === "ar" ? "وزن الصاع (كجم)" : "Sa' Weight (kg)"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                kg
              </span>
              <Input
                id="saa-weight"
                type="number"
                step="0.1"
                placeholder="2.5"
                defaultValue={saaWeight}
                onChange={(e) => debouncedSetSaaWeight(e.target.value)}
                className="pl-10"
                dir="ltr"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {language === "ar" 
                ? "الصاع القياسي ≈ 2.5 كجم"
                : "Standard Sa' ≈ 2.5 kg"}
            </p>
          </div>
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateZakat} 
          className="btn-accent w-full h-12"
          size="lg"
          disabled={!pricePerKg}
        >
          <Calculator className="mr-2 h-5 w-5" />
          {language === "ar" ? "احسب زكاة الفطر" : "Calculate Zakat al-Fitr"}
        </Button>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20"
          >
            <h4 className="text-lg font-semibold text-primary mb-4 text-center">
              {language === "ar" ? "زكاة الفطر الخاصة بك" : "Your Zakat al-Fitr"}
            </h4>
            
            <div className="text-center mb-4">
              <span className="text-4xl font-black text-primary">
                {formatCurrency(result.totalAmount)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "لكل شخص" : "Per Person"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.perPerson)}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "عدد الأفراد" : "Family Members"}
                </p>
                <p className="font-semibold text-foreground">
                  {result.members}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "إجمالي الوزن" : "Total Food Weight"}
                </p>
                <p className="font-semibold text-foreground">
                  {result.totalWeight.toFixed(2)} kg
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
              <p className="text-sm text-accent text-center">
                {language === "ar"
                  ? "💡 يجب دفع زكاة الفطر قبل صلاة العيد"
                  : "💡 Zakat al-Fitr must be paid before Eid prayer"}
              </p>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
