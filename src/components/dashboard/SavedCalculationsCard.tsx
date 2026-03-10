import { motion } from "framer-motion";
import { History, Trash2, Calculator, Wallet, Building2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSavedCalculations, SavedCalculation } from "@/hooks/useSavedCalculations";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { formatDistanceToNow } from "date-fns";

function CalculationIcon({ type }: { type: SavedCalculation["type"] }) {
  switch (type) {
    case "zakat":
      return <Calculator className="h-4 w-4" />;
    case "salary":
      return <Wallet className="h-4 w-4" />;
    case "financing":
      return <Building2 className="h-4 w-4" />;
  }
}

function CalculationSummary({ calc }: { calc: SavedCalculation }) {
  const { getCurrencyByCode } = useCurrency();
  const currency = getCurrencyByCode(calc.currencyCode);

  const formatAmount = (amount: number) => {
    return `${currency.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  switch (calc.type) {
    case "zakat":
      return (
        <span className="text-primary font-medium">
          {formatAmount(calc.result.zakatDue)}
        </span>
      );
    case "salary":
      return (
        <span className="text-primary font-medium">
          {formatAmount(calc.result.netSalary)}
        </span>
      );
    case "financing":
      return (
        <span className="text-primary font-medium">
          {formatAmount(calc.result.monthlyPayment)}/mo
        </span>
      );
  }
}

export function SavedCalculationsCard() {
  const { t } = useLanguage();
  const { calculations, deleteCalculation, clearAllCalculations } = useSavedCalculations();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">{t("dashboard.savedCalculations")}</CardTitle>
            </div>
            {calculations.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllCalculations}>
                <Trash2 className="h-4 w-4 mr-1" />
                {t("dashboard.clearAll")}
              </Button>
            )}
          </div>
          <CardDescription>{t("dashboard.savedDescription")}</CardDescription>
        </CardHeader>
        <CardContent>
          {calculations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <History className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p>{t("dashboard.noSavedCalculations")}</p>
            </div>
          ) : (
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-3">
                {calculations.map((calc) => (
                  <div
                    key={calc.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-background rounded-full">
                        <CalculationIcon type={calc.type} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm capitalize">{calc.type}</span>
                        <span className="text-xs text-muted-foreground">
                          {formatDistanceToNow(calc.timestamp, { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CalculationSummary calc={calc} />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => deleteCalculation(calc.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
