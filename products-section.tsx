import { useState, useEffect, useRef } from "react";
import { Camera, Battery, Wind, Expand, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  description: string;
  tagline: string;
  specs: {
    camera: string;
    flightTime: string;
    range: string;
    weight: string;
  };
  features: string[];
  isNew?: boolean;
  isPro?: boolean;
}

const products: Product[] = [
  {
    id: "mavic-3-pro",
    name: "DJI Mavic 3 Pro",
    description: "Peşəkar çəkilişlər üçün ən güclü seçim.",
    tagline: "Hasselblad kamera ilə",
    specs: {
      camera: "4/3 CMOS Hasselblad",
      flightTime: "46 dəqiqə",
      range: "15 km",
      weight: "958g",
    },
    features: ["5.1K Video", "Üç kamera sistemi", "Maneə aşkarlaması"],
    isPro: true,
  },
  {
    id: "mini-4-pro",
    name: "DJI Mini 4 Pro",
    description: "Ultra yüngül, güclü və səyahətlər üçün ideal.",
    tagline: "249g altında",
    specs: {
      camera: "1/1.3\" CMOS",
      flightTime: "34 dəqiqə",
      range: "20 km",
      weight: "249g",
    },
    features: ["4K/60fps HDR", "Omnidirectional sensing", "ActiveTrack 360"],
    isNew: true,
  },
  {
    id: "air-3",
    name: "DJI Air 3",
    description: "İki kameralı sistemlə möhtəşəm təsvir keyfiyyəti.",
    tagline: "Dual kamera gücü",
    specs: {
      camera: "1/1.3\" CMOS x2",
      flightTime: "46 dəqiqə",
      range: "20 km",
      weight: "720g",
    },
    features: ["48MP Foto", "İki tele-kamera", "O3+ Transmissiya"],
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`flip-card h-[480px] transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      data-testid={`card-product-${product.id}`}
    >
      <div className={`flip-card-inner relative w-full h-full ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
        <div className="flip-card-front absolute inset-0 w-full h-full">
          <div className="h-full rounded-lg border border-border bg-card p-6 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-4">
              <div className="flex flex-wrap gap-2">
                {product.isNew && (
                  <Badge variant="default" className="bg-green-500/90 text-white">
                    Yeni
                  </Badge>
                )}
                {product.isPro && (
                  <Badge variant="secondary">Pro</Badge>
                )}
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center py-8">
              <div className="w-40 h-40 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full animate-pulse-glow" />
                <div className="absolute inset-4 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center">
                  <Camera className="w-16 h-16 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <p className="text-xs text-primary font-medium mb-1">{product.tagline}</p>
              <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
              <p className="text-muted-foreground text-sm">{product.description}</p>
            </div>

            <div className="mt-4 flex items-center gap-1 text-primary text-sm font-medium">
              <span>Ətraflı</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="flip-card-back absolute inset-0 w-full h-full">
          <div className="h-full rounded-lg border border-primary/30 bg-card p-6 flex flex-col neon-glow">
            <h3 className="text-xl font-bold text-foreground mb-4">{product.name}</h3>

            <div className="space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Camera className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Kamera</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{product.specs.camera}</p>
                </div>
                <div className="p-3 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Battery className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Uçuş</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{product.specs.flightTime}</p>
                </div>
                <div className="p-3 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Wind className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Məsafə</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{product.specs.range}</p>
                </div>
                <div className="p-3 rounded-md bg-muted/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Expand className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Çəki</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{product.specs.weight}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">Xüsusiyyətlər</p>
                <div className="flex flex-wrap gap-2">
                  {product.features.map((feature) => (
                    <Badge key={feature} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Button className="w-full mt-4" data-testid={`button-buy-${product.id}`}>
              Sifariş ver
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      className="py-24 lg:py-32 bg-background relative overflow-hidden"
      data-testid="section-products"
    >
      <div className="absolute inset-0 mesh-gradient opacity-30" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Məhsullarımız
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Peşəkar və həvəskar istifadəçilər üçün ən yaxşı DJI dron modelləri
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
