import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Sprout, Droplets, Scale, Calculator, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

type IrrigationType = "natural" | "artificial" | "mixed";
type CropType = "grains" | "fruits" | "vegetables" | "other";

interface AgriculturalResult {
  totalValue: number;
  rate: number;
  zakatQty: number;
  zakatAmount: number;
  meetsNisab: boolean;
}

const NISAB_KG = 653; // 5 Wasq ≈ 653 kg

export function AgriculturalZakatCalculator() {
  const { currency } = useCurrency();
  const { language } = useLanguage();
  
  const [irrigationType, setIrrigationType] = useState<IrrigationType>("natural");
  const [cropType, setCropType] = useState<CropType>("grains");
  const [quantity, setQuantity] = useState("");
  const [pricePerKg, setPricePerKg] = useState("");
  const [result, setResult] = useState<AgriculturalResult | null>(null);

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 2,
    }).format(amount);
  }, [currency.code, language]);

  const getRate = (type: IrrigationType): number => {
    switch (type) {
      case "natural": return 0.10; // 10%
      case "artificial": return 0.05; // 5%
      case "mixed": return 0.075; // 7.5%
    }
  };

  const calculateZakat = () => {
    const qty = parseFloat(quantity) || 0;
    const price = parseFloat(pricePerKg) || 0;
    const rate = getRate(irrigationType);
    
    const totalValue = qty * price;
    const zakatQty = qty * rate;
    const zakatAmount = totalValue * rate;
    const meetsNisab = qty >= NISAB_KG;

    setResult({
      totalValue,
      rate,
      zakatQty,
      zakatAmount,
      meetsNisab,
    });
  };

  const irrigationOptions = [
    { 
      value: "natural" as IrrigationType, 
      label: language === "ar" ? "طبيعي (مطر/نهر)" : "Natural (Rain/River)", 
      rate: "10%" 
    },
    { 
      value: "artificial" as IrrigationType, 
      label: language === "ar" ? "صناعي (مضخة/بئر)" : "Artificial (Pump/Well)", 
      rate: "5%" 
    },
    { 
      value: "mixed" as IrrigationType, 
      label: language === "ar" ? "مختلط" : "Mixed", 
      rate: "7.5%" 
    },
  ];

  const cropOptions = [
    { value: "grains" as CropType, label: language === "ar" ? "حبوب (قمح، أرز، شعير)" : "Grains (Wheat, Rice, Barley)" },
    { value: "fruits" as CropType, label: language === "ar" ? "فواكه (تمر، عنب، زيتون)" : "Fruits (Dates, Grapes, Olives)" },
    { value: "vegetables" as CropType, label: language === "ar" ? "خضروات" : "Vegetables" },
    { value: "other" as CropType, label: language === "ar" ? "محاصيل أخرى" : "Other Crops" },
  ];

  return (
    <Card className="border-accent/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Sprout className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-black text-primary">
              {language === "ar" ? "زكاة الزروع (العُشر)" : "Agricultural Zakat (Ushr)"}
            </CardTitle>
            <CardDescription>
              {language === "ar" 
                ? "احسب الزكاة على المنتجات الزراعية"
                : "Calculate Zakat on agricultural produce"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Info Box */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === "ar"
              ? `العُشر هو زكاة على المنتجات الزراعية. النسبة 10% للري الطبيعي و5% للري الصناعي. النصاب 653 كجم (5 وسق).`
              : `Ushr is Zakat on agricultural produce. Rate is 10% for naturally irrigated and 5% for artificially irrigated crops. Nisab is ${NISAB_KG} kg (5 Wasq).`}
          </p>
        </div>

        {/* Crop Type */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Sprout className="h-4 w-4 text-muted-foreground" />
            {language === "ar" ? "نوع المحصول" : "Crop Type"}
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {cropOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setCropType(option.value)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  cropType === option.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border hover:border-primary/50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Irrigation Type - Segmented Control */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-muted-foreground" />
            {language === "ar" ? "طريقة الري" : "Irrigation Method"}
          </Label>
          <div className="bg-muted/50 p-1 rounded-xl flex gap-1">
            {irrigationOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  setIrrigationType(option.value);
                  setResult(null);
                }}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                  irrigationType === option.value
                    ? "bg-card shadow-md text-accent border border-accent/20"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div>{option.label}</div>
                <div className="text-xs mt-1 opacity-70">{option.rate}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity and Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="agri-qty" className="flex items-center gap-2">
              <Scale className="h-4 w-4 text-muted-foreground" />
              {language === "ar" ? "كمية المحصول (كجم)" : "Produce Quantity (kg)"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                kg
              </span>
              <Input
                id="agri-qty"
                type="number"
                placeholder="0"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setResult(null);
                }}
                className="pl-10"
                dir="ltr"
              />
            </div>
            {parseFloat(quantity) > 0 && parseFloat(quantity) < NISAB_KG && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {language === "ar" 
                  ? `أقل من النصاب (${NISAB_KG} كجم)`
                  : `Below Nisab threshold (${NISAB_KG} kg)`}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="agri-price">
              {language === "ar" ? "سعر السوق (لكل كجم)" : "Market Price (per kg)"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {currency.symbol}
              </span>
              <Input
                id="agri-price"
                type="number"
                placeholder="0.00"
                value={pricePerKg}
                onChange={(e) => {
                  setPricePerKg(e.target.value);
                  setResult(null);
                }}
                className="pl-10"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateZakat} 
          className="btn-accent w-full h-12"
          size="lg"
          disabled={!quantity || !pricePerKg}
        >
          <Calculator className="mr-2 h-5 w-5" />
          {language === "ar" ? "احسب العُشر" : "Calculate Ushr"}
        </Button>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20"
          >
            {!result.meetsNisab && (
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-3 mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <p className="text-sm text-destructive">
                  {language === "ar"
                    ? "الكمية أقل من النصاب. الزكاة غير واجبة ولكن يُستحب إخراجها."
                    : "Quantity is below Nisab. Zakat is not obligatory but recommended."}
                </p>
              </div>
            )}

            <h4 className="text-lg font-semibold text-primary mb-4 text-center">
              {language === "ar" ? "زكاتك الزراعية (العُشر)" : "Your Agricultural Zakat (Ushr)"}
            </h4>
            
            <div className="text-center mb-4">
              <span className="text-4xl font-black text-primary">
                {formatCurrency(result.zakatAmount)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "القيمة الإجمالية" : "Total Value"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.totalValue)}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "نسبة الزكاة" : "Zakat Rate"}
                </p>
                <p className="font-semibold text-foreground">
                  {(result.rate * 100)}%
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "كمية الزكاة" : "Zakat Quantity"}
                </p>
                <p className="font-semibold text-foreground">
                  {result.zakatQty.toFixed(2)} kg
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "حالة النصاب" : "Nisab Status"}
                </p>
                <p className={`font-semibold ${result.meetsNisab ? "text-success" : "text-destructive"}`}>
                  {result.meetsNisab 
                    ? (language === "ar" ? "فوق النصاب ✓" : "Above ✓")
                    : (language === "ar" ? "أقل من النصاب" : "Below")}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
