import { Calculator } from "lucide-react";

export function MetalZakatFormula() {
  return (
    <div className="my-8 rounded-xl border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-gold/5 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
          <Calculator className="h-5 w-5 text-accent" />
        </div>
        <h4 className="font-display text-lg font-bold text-foreground">
          Zakat Calculation Formula for Precious Metals
        </h4>
      </div>

      {/* LaTeX-style formula display */}
      <div className="bg-card rounded-lg border border-border p-6 text-center overflow-x-auto">
        <div className="inline-block text-lg md:text-xl font-mono">
          <span className="text-accent font-semibold">V</span>
          <sub className="text-muted-foreground">total</sub>
          <span className="mx-2">=</span>
          <span className="text-foreground">(</span>
          <span className="text-gold font-semibold">W</span>
          <sub className="text-muted-foreground">gold</sub>
          <span className="mx-1">×</span>
          <span className="text-gold font-semibold">P</span>
          <sub className="text-muted-foreground">gram</sub>
          <span className="text-foreground">)</span>
          <span className="mx-2">+</span>
          <span className="text-foreground">(</span>
          <span className="text-muted-foreground font-semibold">W</span>
          <sub className="text-muted-foreground">silver</sub>
          <span className="mx-1">×</span>
          <span className="text-muted-foreground font-semibold">P</span>
          <sub className="text-muted-foreground">gram</sub>
          <span className="text-foreground">)</span>
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="font-mono text-accent font-semibold">V<sub>total</sub></span>
          <span>= Total value of precious metals in local currency</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-gold font-semibold">W<sub>gold</sub></span>
          <span>= Weight of gold in grams (pure 24K equivalent)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-gold font-semibold">P<sub>gram</sub></span>
          <span>= Current price per gram in local currency</span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <p className="text-sm">
          <strong className="text-foreground">Zakat Due:</strong>{" "}
          <span className="text-muted-foreground">
            If V<sub>total</sub> ≥ Nisab threshold, then <span className="text-accent font-semibold">Zakat = V<sub>total</sub> × 2.5%</span>
          </span>
        </p>
      </div>
    </div>
  );
}
