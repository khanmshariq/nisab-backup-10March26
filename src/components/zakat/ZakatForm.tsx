import { ZakatData } from "@/pages/ZakatCalculator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NisabStandardSelector } from "./NisabStandardSelector";
import { Calculator, Coins, Wallet, Building2, CreditCard, DollarSign, AlertCircle, Landmark, TrendingUp, PieChart, Bitcoin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
interface ZakatFormProps {
  data: ZakatData;
  setData: (data: ZakatData) => void;
  localPrices: { gold24k999: number | null; gold24k995: number | null; gold22k: number | null; gold18k: number | null; silver: number | null };
  onLocalPriceChange: (metal: "gold24k999" | "gold24k995" | "gold22k" | "gold18k" | "silver", value: number | null) => void;
  onCalculate: (data: ZakatData) => void;
  currencySymbol: string;
}

export function ZakatForm({ 
  data, 
  setData, 
  localPrices, 
  onLocalPriceChange, 
  onCalculate, 
  currencySymbol 
}: ZakatFormProps) {
  const { t, isRTL } = useLanguage();

  const updateAsset = (key: keyof ZakatData["assets"], value: string) => {
    const numValue = parseFloat(value) || 0;
    setData({
      ...data,
      assets: {
        ...data.assets,
        [key]: numValue,
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(data);
  };

  const isCalculateDisabled = localPrices.gold24k999 === null || localPrices.gold24k995 === null || localPrices.gold22k === null || localPrices.gold18k === null || localPrices.silver === null || 
                               localPrices.gold24k999 <= 0 || localPrices.gold24k995 <= 0 || localPrices.gold22k <= 0 || localPrices.gold18k <= 0 || localPrices.silver <= 0;

  return (
    <form onSubmit={handleSubmit} className="card-elevated p-6 md:p-8 space-y-8">
      {/* Local Metal Prices Section - Required */}
      <div className="rounded-lg border-2 border-accent/30 bg-accent/5 p-4">
        <h3 className="font-display text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
          <Coins className="h-5 w-5 text-accent" />
          {t("price.localPrices")}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {t("price.enterLocalPricesDesc")}
        </p>
        
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Gold Price 24kt-999 */}
          <div>
            <Label htmlFor="localGold24k999" className="text-sm font-medium flex items-center gap-2">
              <span className="text-yellow-500">●</span>
              {t("price.gold24k999PerGram")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="localGold24k999"
                type="number"
                min="0"
                step="0.01"
                placeholder={t("price.enterPrice")}
                value={localPrices.gold24k999 ?? ""}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  onLocalPriceChange("gold24k999", value);
                }}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"} ${!localPrices.gold24k999 ? "border-destructive/50" : "border-accent/50"}`}
              />
            </div>
          </div>

          {/* Gold Price 24kt-995 */}
          <div>
            <Label htmlFor="localGold24k995" className="text-sm font-medium flex items-center gap-2">
              <span className="text-yellow-500">●</span>
              {t("price.gold24k995PerGram")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="localGold24k995"
                type="number"
                min="0"
                step="0.01"
                placeholder={t("price.enterPrice")}
                value={localPrices.gold24k995 ?? ""}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  onLocalPriceChange("gold24k995", value);
                }}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"} ${!localPrices.gold24k995 ? "border-destructive/50" : "border-accent/50"}`}
              />
            </div>
          </div>

          {/* Gold Price 22kt */}
          <div>
            <Label htmlFor="localGold22k" className="text-sm font-medium flex items-center gap-2">
              <span className="text-yellow-500">●</span>
              {t("price.gold22kPerGram")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="localGold22k"
                type="number"
                min="0"
                step="0.01"
                placeholder={t("price.enterPrice")}
                value={localPrices.gold22k ?? ""}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  onLocalPriceChange("gold22k", value);
                }}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"} ${!localPrices.gold22k ? "border-destructive/50" : "border-accent/50"}`}
              />
            </div>
          </div>

          {/* Gold Price 18kt */}
          <div>
            <Label htmlFor="localGold18k" className="text-sm font-medium flex items-center gap-2">
              <span className="text-yellow-500">●</span>
              {t("price.gold18kPerGram")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="localGold18k"
                type="number"
                min="0"
                step="0.01"
                placeholder={t("price.enterPrice")}
                value={localPrices.gold18k ?? ""}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  onLocalPriceChange("gold18k", value);
                }}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"} ${!localPrices.gold18k ? "border-destructive/50" : "border-accent/50"}`}
              />
            </div>
          </div>

          {/* Local Silver Price */}
          <div>
            <Label htmlFor="localSilver" className="text-sm font-medium flex items-center gap-2">
              <span className="text-slate-400">●</span>
              {t("price.silverPricePerGram")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="localSilver"
                type="number"
                min="0"
                step="0.01"
                placeholder={t("price.enterPrice")}
                value={localPrices.silver ?? ""}
                onChange={(e) => {
                  const value = e.target.value ? parseFloat(e.target.value) : null;
                  onLocalPriceChange("silver", value);
                }}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"} ${!localPrices.silver ? "border-destructive/50" : "border-accent/50"}`}
              />
            </div>
          </div>
        </div>

        {isCalculateDisabled && (
          <div className="mt-3 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-500">
            <AlertCircle className="h-4 w-4" />
            <span>{t("price.pricesRequired")}</span>
          </div>
        )}
      </div>

      {/* Nisab Standard Selector */}
      <div>
        <Label className="text-sm font-medium mb-2 block">{t("zakat.nisabStandard")}</Label>
        <NisabStandardSelector
          value={data.nisabStandard}
          onChange={(value) => setData({ ...data, nisabStandard: value })}
        />
      </div>

      {/* Assets Section */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Wallet className={`h-5 w-5 text-accent ${isRTL ? "icon-directional" : ""}`} />
          {t("zakat.assets")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Cash */}
          <div>
            <Label htmlFor="cash" className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              {t("zakat.cashOnly")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="cash"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.cash || ""}
                onChange={(e) => updateAsset("cash", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>

          {/* Bank Balance */}
          <div>
            <Label htmlFor="bankBalance" className="text-sm font-medium flex items-center gap-2">
              <Landmark className="h-4 w-4 text-muted-foreground" />
              {t("zakat.bankBalance")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="bankBalance"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.bankBalance || ""}
                onChange={(e) => updateAsset("bankBalance", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>

          {/* 24kt Gold-999 */}
          <div>
            <Label htmlFor="gold24k999" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.gold24k999")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="gold24k999"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.gold24k999 || ""}
                onChange={(e) => updateAsset("gold24k999", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* 24kt Gold-995 */}
          <div>
            <Label htmlFor="gold24k995" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.gold24k995")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="gold24k995"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.gold24k995 || ""}
                onChange={(e) => updateAsset("gold24k995", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* 22kt Gold */}
          <div>
            <Label htmlFor="gold22k" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.gold22k")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="gold22k"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.gold22k || ""}
                onChange={(e) => updateAsset("gold22k", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* 18kt Gold */}
          <div>
            <Label htmlFor="gold18k" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.gold18k")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="gold18k"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.gold18k || ""}
                onChange={(e) => updateAsset("gold18k", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* Silver-999 */}
          <div>
            <Label htmlFor="silver999" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.silver999")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="silver999"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.silver999 || ""}
                onChange={(e) => updateAsset("silver999", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* Silver Jewellery */}
          <div>
            <Label htmlFor="silverJewellery" className="text-sm font-medium flex items-center gap-2">
              <Coins className="h-4 w-4 text-muted-foreground" />
              {t("zakat.silverJewellery")} ({t("zakat.grams")})
            </Label>
            <div className="mt-2">
              <Input
                id="silverJewellery"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.silverJewellery || ""}
                onChange={(e) => updateAsset("silverJewellery", e.target.value)}
                className={`h-12 ${isRTL ? "text-right" : ""}`}
              />
            </div>
          </div>

          {/* Stocks */}
          <div>
            <Label htmlFor="stocks" className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              {t("zakat.stocks")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="stocks"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.stocks || ""}
                onChange={(e) => updateAsset("stocks", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>

          {/* Mutual Funds */}
          <div>
            <Label htmlFor="mutualFunds" className="text-sm font-medium flex items-center gap-2">
              <PieChart className="h-4 w-4 text-muted-foreground" />
              {t("zakat.mutualFunds")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="mutualFunds"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.mutualFunds || ""}
                onChange={(e) => updateAsset("mutualFunds", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>

          {/* Cryptocurrencies */}
          <div>
            <Label htmlFor="crypto" className="text-sm font-medium flex items-center gap-2">
              <Bitcoin className="h-4 w-4 text-muted-foreground" />
              {t("zakat.crypto")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="crypto"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.crypto || ""}
                onChange={(e) => updateAsset("crypto", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>

          {/* Business Goods */}
          <div className="sm:col-span-2">
            <Label htmlFor="businessGoods" className="text-sm font-medium flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              {t("zakat.businessGoods")}
            </Label>
            <div className="mt-2 relative">
              <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
                {currencySymbol}
              </span>
              <Input
                id="businessGoods"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={data.assets.businessGoods || ""}
                onChange={(e) => updateAsset("businessGoods", e.target.value)}
                className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Liabilities Section */}
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <CreditCard className={`h-5 w-5 text-destructive ${isRTL ? "icon-directional" : ""}`} />
          {t("zakat.liabilities")}
        </h3>
        <div>
          <Label htmlFor="liabilities" className="text-sm font-medium">
            {t("zakat.debts")}
          </Label>
          <div className="mt-2 relative">
            <span className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 text-muted-foreground`}>
              {currencySymbol}
            </span>
            <Input
              id="liabilities"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={data.liabilities || ""}
              onChange={(e) => setData({ ...data, liabilities: parseFloat(e.target.value) || 0 })}
              className={`h-12 ${isRTL ? "pr-10 text-right" : "pl-10"}`}
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <Button 
        type="submit" 
        size="lg" 
        className="btn-accent w-full h-12"
        disabled={isCalculateDisabled}
      >
        <Calculator className={`h-5 w-5 ${isRTL ? "ms-2" : "mr-2"}`} />
        {t("zakat.calculateBtn")}
      </Button>
    </form>
  );
}
