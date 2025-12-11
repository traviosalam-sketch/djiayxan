import { useEffect, useRef, useState } from "react";
import { Shield, Award, Headphones, Truck } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Rəsmi Zəmanət",
    description: "Bütün məhsullar rəsmi DJI zəmanəti ilə təmin edilir.",
  },
  {
    icon: Award,
    title: "Sertifikatlı Xidmət",
    description: "DJI tərəfindən sertifikatlı texniki xidmət mərkəzi.",
  },
  {
    icon: Headphones,
    title: "7/24 Dəstək",
    description: "İstənilən sualınız üçün peşəkar dəstək xidməti.",
  },
  {
    icon: Truck,
    title: "Sürətli Çatdırılma",
    description: "Azərbaycanın hər yerinə sürətli və təhlükəsiz çatdırılma.",
  },
];

function BlueprintSVG() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05]"
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="0.5" className="text-primary">
        <rect x="100" y="100" width="200" height="100" strokeDasharray="5,5" />
        <circle cx="100" cy="100" r="30" strokeDasharray="3,3" />
        <circle cx="300" cy="100" r="30" strokeDasharray="3,3" />
        <circle cx="100" cy="200" r="30" strokeDasharray="3,3" />
        <circle cx="300" cy="200" r="30" strokeDasharray="3,3" />
        <line x1="100" y1="150" x2="300" y2="150" strokeDasharray="10,5" />
        <line x1="200" y1="100" x2="200" y2="200" strokeDasharray="10,5" />
        <ellipse cx="200" cy="150" rx="40" ry="20" strokeDasharray="4,4" />
        <path d="M 70 100 L 30 70" strokeDasharray="2,2" />
        <path d="M 330 100 L 370 70" strokeDasharray="2,2" />
        <path d="M 70 200 L 30 230" strokeDasharray="2,2" />
        <path d="M 330 200 L 370 230" strokeDasharray="2,2" />
      </g>
    </svg>
  );
}

export function CompanySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden"
      data-testid="section-about"
    >
      <BlueprintSVG />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Biz kimik?
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Biz DJI dronlarının rəsmi təchizatçısıyıq. Peşəkar çəkilişlər, sənaye inspeksiyası, xəritələmə və təhlükəsizlik sahələri üçün tam həllər təqdim edirik.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Azərbaycanda dron texnologiyalarının inkişafına töhfə verməyi, müştərilərimizə ən yüksək keyfiyyətli məhsul və xidmətləri təqdim etməyi hədəfləyirik. Peşəkar komandamız sizə ən uyğun həlli tapmaqda yardımçı olacaq.
            </p>
          </div>

          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 rounded-lg bg-card border border-border transition-all duration-500 hover-elevate`}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`feature-card-${index}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "5+", label: "İl təcrübə" },
            { value: "1000+", label: "Satılmış dron" },
            { value: "500+", label: "Məmnun müştəri" },
            { value: "24/7", label: "Dəstək xidməti" },
          ].map((stat, index) => (
            <div key={index} data-testid={`stat-${index}`}>
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
