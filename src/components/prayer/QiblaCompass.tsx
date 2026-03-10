import { Compass, Navigation } from "lucide-react";

export function QiblaCompass() {
  // Mock Qibla direction (in degrees from North)
  const qiblaDirection = 58; // Example: New York to Mecca

  return (
    <div className="card-elevated p-6">
      <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
        <Compass className="h-5 w-5 text-accent" />
        Qibla Direction
      </h3>
      
      <div className="flex flex-col items-center">
        {/* Compass Visual */}
        <div className="relative h-40 w-40">
          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-border bg-muted/30" />
          
          {/* Direction Markers */}
          <div className="absolute inset-4 rounded-full border-2 border-border/50">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">N</span>
            <span className="absolute top-1/2 -right-3 -translate-y-1/2 text-xs font-medium text-muted-foreground">E</span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">S</span>
            <span className="absolute top-1/2 -left-3 -translate-y-1/2 text-xs font-medium text-muted-foreground">W</span>
          </div>

          {/* Qibla Arrow */}
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: `rotate(${qiblaDirection}deg)` }}
          >
            <div className="flex flex-col items-center">
              <Navigation className="h-8 w-8 text-accent fill-accent" />
              <div className="h-12 w-1 bg-accent/30" />
            </div>
          </div>

          {/* Center Dot */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-accent" />
        </div>

        {/* Direction Info */}
        <div className="mt-4 text-center">
          <div className="font-display text-2xl font-bold text-foreground">
            {qiblaDirection}° NE
          </div>
          <div className="text-sm text-muted-foreground">
            Direction to Mecca
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground text-center">
          Point your device towards North for accurate direction
        </p>
      </div>
    </div>
  );
}
