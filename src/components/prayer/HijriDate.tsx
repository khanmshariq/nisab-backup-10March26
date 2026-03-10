import { Calendar } from "lucide-react";

export function HijriDate() {
  // Mock Hijri date - in production, use a library like moment-hijri
  const gregorianDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Mock Hijri conversion
  const hijriDate = "15 Rajab 1447";

  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
        <Calendar className="h-5 w-5 text-accent" />
        Islamic Date
      </h3>
      
      <div className="space-y-4">
        {/* Hijri Date */}
        <div className="rounded-xl bg-accent/10 p-4 text-center">
          <div className="text-sm font-medium text-accent">Hijri Calendar</div>
          <div className="mt-1 font-display text-2xl font-bold text-foreground">
            {hijriDate}
          </div>
          <div className="mt-1 text-xl text-muted-foreground" dir="rtl">
            ١٥ رجب ١٤٤٧
          </div>
        </div>

        {/* Gregorian Date */}
        <div className="rounded-lg bg-muted p-4 text-center">
          <div className="text-sm font-medium text-muted-foreground">Gregorian</div>
          <div className="mt-1 text-foreground font-medium">
            {gregorianDate}
          </div>
        </div>
      </div>
    </div>
  );
}
