import { motion } from "framer-motion";
import { Calendar, Clock, RotateCcw, Play, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useHawlTracker } from "@/hooks/useHawlTracker";
import { useLanguage } from "@/contexts/LanguageContext";
import { format } from "date-fns";

export function HawlTrackerCard() {
  const { t } = useLanguage();
  const { hasActiveHawl, getHawlStatus, startNewHawl, resetHawl } = useHawlTracker();
  const status = getHawlStatus();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">{t("dashboard.hawlTracker")}</CardTitle>
            </div>
            {hasActiveHawl && (
              <Button variant="ghost" size="sm" onClick={resetHawl}>
                <RotateCcw className="h-4 w-4 mr-1" />
                {t("dashboard.reset")}
              </Button>
            )}
          </div>
          <CardDescription>{t("dashboard.hawlDescription")}</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {!hasActiveHawl ? (
            <div className="text-center py-6">
              <p className="text-muted-foreground mb-4">{t("dashboard.noActiveHawl")}</p>
              <Button onClick={() => startNewHawl()} className="gap-2">
                <Play className="h-4 w-4" />
                {t("dashboard.startHawl")}
              </Button>
            </div>
          ) : status ? (
            <div className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("dashboard.progress")}</span>
                  <span className="font-medium">{status.percentComplete.toFixed(1)}%</span>
                </div>
                <Progress value={status.percentComplete} className="h-3" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-primary">{status.daysElapsed}</p>
                  <p className="text-xs text-muted-foreground">{t("dashboard.daysElapsed")}</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-primary">{status.daysRemaining}</p>
                  <p className="text-xs text-muted-foreground">{t("dashboard.daysRemaining")}</p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center justify-between text-sm pt-2 border-t">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{t("dashboard.started")}: {format(status.startDate, "PP")}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>{t("dashboard.ends")}: {format(status.endDate, "PP")}</span>
                </div>
              </div>

              {/* Complete Status */}
              {status.isComplete && (
                <div className="bg-success/10 border border-success/20 rounded-lg p-4 flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <div>
                    <p className="font-medium text-success">{t("dashboard.hawlComplete")}</p>
                    <p className="text-sm text-muted-foreground">{t("dashboard.zakatDue")}</p>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </motion.div>
  );
}
