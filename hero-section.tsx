import { Suspense, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drone3D } from "./drone-3d";

function Particle({ delay, left, duration }: { delay: number; left: number; duration: number }) {
  return (
    <div
      className="absolute w-1 h-1 bg-primary/60 rounded-full"
      style={{
        left: `${left}%`,
        bottom: "-10px",
        animationName: "particle-float",
        animationDuration: `${duration}s`,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function LoadingDrone() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-32 h-32 relative">
        <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-ping" />
        <div className="absolute inset-4 border-2 border-primary/50 rounded-full animate-pulse" />
        <div className="absolute inset-8 bg-primary/20 rounded-full animate-pulse" />
      </div>
    </div>
  );
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("support")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/20"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <Particle 
            key={i} 
            delay={i * 0.5} 
            left={Math.random() * 100} 
            duration={8 + Math.random() * 4} 
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-30 dark:opacity-50">
        <Suspense fallback={<LoadingDrone />}>
          <Drone3D />
        </Suspense>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="block text-foreground">DJI Dronları</span>
            <span className="block gradient-text mt-2">
              Peşəkar uçuşun yeni səviyyəsi
            </span>
          </h1>

          <p
            className={`max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-10 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Rəsmi distribütordan ən son dron modelləri, aksesuarlar və texniki dəstək.
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="text-lg px-8 neon-glow"
              data-testid="button-view-drones"
            >
              Dronlara bax
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="text-lg px-8 backdrop-blur-sm bg-background/50"
              data-testid="button-contact"
            >
              Bizimlə əlaqə
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        aria-label="Aşağı sürüşdür"
        data-testid="button-scroll-down"
      >
        <span className="text-sm">Kəşf et</span>
        <ChevronDown className="w-6 h-6 animate-scroll-bounce" />
      </button>
    </section>
  );
}
