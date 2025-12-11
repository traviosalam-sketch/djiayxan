import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { ProductsSection } from "@/components/products-section";
import { CompanySection } from "@/components/company-section";
import { SupportSection } from "@/components/support-section";
import { Footer } from "@/components/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ProductsSection />
        <CompanySection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
}
