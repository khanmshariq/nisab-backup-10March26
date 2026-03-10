import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useGeoLanguage } from "@/hooks/useGeoLanguage";

export function GeoLanguageModal() {
  const { showModal, dismiss } = useGeoLanguage();
  const { setLanguage } = useLanguage();

  const handleChoice = (lang: "en" | "ar") => {
    setLanguage(lang);
    dismiss(lang);
  };

  return (
    <Dialog open={showModal} onOpenChange={() => handleChoice("en")}>
      <DialogContent className="max-w-sm rounded-2xl border-accent/30 bg-background p-8">
        <DialogHeader className="items-center text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
            <Globe className="h-6 w-6 text-accent" />
          </div>
          <DialogTitle className="text-xl font-semibold text-foreground">
            Choose Your Language
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            اختر لغتك المفضلة
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex flex-col gap-3">
          <Button
            onClick={() => handleChoice("en")}
            variant="outline"
            className="h-12 text-base font-medium"
          >
            Continue in English
          </Button>
          <Button
            onClick={() => handleChoice("ar")}
            className="h-12 text-base font-medium bg-accent text-accent-foreground hover:bg-accent/90"
          >
            المتابعة باللغة العربية
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
