import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Store, Building2, Wallet, FileText, Calculator, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useLanguage } from "@/contexts/LanguageContext";

interface BusinessZakatResult {
  totalAssets: number;
  totalLiabilities: number;
  netZakatable: number;
  zakatDue: number;
}

export function BusinessZakatCalculator() {
  const { currency } = useCurrency();
  const { language, isRTL } = useLanguage();
  
  const [assets, setAssets] = useState({
    cash: "",
    bank: "",
    inventory: "",
    receivables: "",
    rawMaterials: "",
    workInProgress: "",
  });
  
  const [liabilities, setLiabilities] = useState({
    payables: "",
    shortTermLoans: "",
    taxesDue: "",
  });
  
  const [result, setResult] = useState<BusinessZakatResult | null>(null);

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-SA" : "en-US", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 2,
    }).format(amount);
  }, [currency.code, language]);

  const handleAssetChange = (key: keyof typeof assets, value: string) => {
    setAssets(prev => ({ ...prev, [key]: value }));
    setResult(null);
  };

  const handleLiabilityChange = (key: keyof typeof liabilities, value: string) => {
    setLiabilities(prev => ({ ...prev, [key]: value }));
    setResult(null);
  };

  const calculateZakat = () => {
    // Calculate total assets: Cash + Bank + Inventory + Receivables + Raw Materials + WIP
    const totalAssets = 
      (parseFloat(assets.cash) || 0) +
      (parseFloat(assets.bank) || 0) +
      (parseFloat(assets.inventory) || 0) +
      (parseFloat(assets.receivables) || 0) +
      (parseFloat(assets.rawMaterials) || 0) +
      (parseFloat(assets.workInProgress) || 0);

    // Calculate total liabilities: Payables + Short-term Loans + Taxes Due
    const totalLiabilities = 
      (parseFloat(liabilities.payables) || 0) +
      (parseFloat(liabilities.shortTermLoans) || 0) +
      (parseFloat(liabilities.taxesDue) || 0);

    // Net Zakatable = Assets - Liabilities
    const netZakatable = Math.max(0, totalAssets - totalLiabilities);
    
    // Zakat = 2.5% of net zakatable
    const zakatDue = netZakatable * 0.025;

    setResult({
      totalAssets,
      totalLiabilities,
      netZakatable,
      zakatDue,
    });
  };

  return (
    <Card className="border-accent/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Store className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-black text-primary">
              {language === "ar" ? "زكاة الأعمال التجارية" : "Business Zakat Calculator"}
            </CardTitle>
            <CardDescription>
              {language === "ar" 
                ? "احسب 2.5% زكاة على صافي أصول العمل"
                : "Calculate 2.5% Zakat on net business assets"}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-6">
        {/* Info Box */}
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            {language === "ar"
              ? "الزكاة واجبة على أصول العمل بما في ذلك المخزون والنقد والمستحقات. الأصول الثابتة كالآلات والعقارات غير خاضعة للزكاة."
              : "Zakat is due on business assets including inventory, cash, and receivables. Fixed assets like machinery and property are NOT Zakatable."}
          </p>
        </div>

        {/* Business Assets */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <TrendingUp className="h-5 w-5" />
            <h3 className="font-semibold">
              {language === "ar" ? "أصول العمل" : "Business Assets"}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="biz-cash" className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "النقد في العمل" : "Cash in Business"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-cash"
                  type="number"
                  placeholder="0.00"
                  value={assets.cash}
                  onChange={(e) => handleAssetChange("cash", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-bank" className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "رصيد البنك" : "Bank Balance"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-bank"
                  type="number"
                  placeholder="0.00"
                  value={assets.bank}
                  onChange={(e) => handleAssetChange("bank", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-inventory" className="flex items-center gap-2">
                <Store className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "قيمة المخزون" : "Inventory Value"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-inventory"
                  type="number"
                  placeholder="0.00"
                  value={assets.inventory}
                  onChange={(e) => handleAssetChange("inventory", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-receivables" className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                {language === "ar" ? "الذمم المدينة" : "Accounts Receivable"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-receivables"
                  type="number"
                  placeholder="0.00"
                  value={assets.receivables}
                  onChange={(e) => handleAssetChange("receivables", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-raw">
                {language === "ar" ? "المواد الخام" : "Raw Materials"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-raw"
                  type="number"
                  placeholder="0.00"
                  value={assets.rawMaterials}
                  onChange={(e) => handleAssetChange("rawMaterials", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-wip">
                {language === "ar" ? "العمل الجاري" : "Work in Progress"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-wip"
                  type="number"
                  placeholder="0.00"
                  value={assets.workInProgress}
                  onChange={(e) => handleAssetChange("workInProgress", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Business Liabilities */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-destructive">
            <TrendingDown className="h-5 w-5" />
            <h3 className="font-semibold">
              {language === "ar" ? "الالتزامات" : "Business Liabilities"}
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="biz-payables">
                {language === "ar" ? "الذمم الدائنة" : "Accounts Payable"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-payables"
                  type="number"
                  placeholder="0.00"
                  value={liabilities.payables}
                  onChange={(e) => handleLiabilityChange("payables", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-loans">
                {language === "ar" ? "القروض قصيرة الأجل" : "Short-term Loans"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-loans"
                  type="number"
                  placeholder="0.00"
                  value={liabilities.shortTermLoans}
                  onChange={(e) => handleLiabilityChange("shortTermLoans", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="biz-taxes">
                {language === "ar" ? "الضرائب المستحقة" : "Taxes Due"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {currency.symbol}
                </span>
                <Input
                  id="biz-taxes"
                  type="number"
                  placeholder="0.00"
                  value={liabilities.taxesDue}
                  onChange={(e) => handleLiabilityChange("taxesDue", e.target.value)}
                  className="pl-10"
                  dir="ltr"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Calculate Button */}
        <Button 
          onClick={calculateZakat} 
          className="btn-accent w-full h-12"
          size="lg"
        >
          <Calculator className="mr-2 h-5 w-5" />
          {language === "ar" ? "احسب زكاة العمل" : "Calculate Business Zakat"}
        </Button>

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20"
          >
            <h4 className="text-lg font-semibold text-primary mb-4 text-center">
              {language === "ar" ? "زكاة عملك التجاري" : "Your Business Zakat"}
            </h4>
            
            <div className="text-center mb-4">
              <span className="text-4xl font-black text-primary">
                {formatCurrency(result.zakatDue)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "إجمالي الأصول" : "Total Assets"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.totalAssets)}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "إجمالي الالتزامات" : "Total Liabilities"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.totalLiabilities)}
                </p>
              </div>
              <div className="bg-background/50 rounded-lg p-3 text-center">
                <p className="text-muted-foreground">
                  {language === "ar" ? "صافي الزكاة" : "Net Zakatable"}
                </p>
                <p className="font-semibold text-foreground">
                  {formatCurrency(result.netZakatable)}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
