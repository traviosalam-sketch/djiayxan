import { useEffect, useRef, useState } from "react";
import { MessageCircle, HelpCircle, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "./contact-form";

const faqs = [
  {
    question: "Dronlar üçün zəmanət müddəti nə qədərdir?",
    answer: "Bütün DJI dronları 12 ay rəsmi zəmanət ilə təmin edilir. DJI Care Refresh ilə əlavə müdafiə də əldə edə bilərsiniz.",
  },
  {
    question: "Dronu necə sifariş edə bilərəm?",
    answer: "Saytımızda istədiyiniz modeli seçib sifariş verə bilərsiniz. Həmçinin bizimlə birbaşa əlaqə saxlayaraq da sifariş verə bilərsiniz.",
  },
  {
    question: "Texniki xidmət göstərirsinizmi?",
    answer: "Bəli, DJI tərəfindən sertifikatlı texniki xidmət mərkəzimiz var. Təmir, kalibrasiya və firmware yenilənməsi xidmətləri göstəririk.",
  },
  {
    question: "Çatdırılma necə həyata keçirilir?",
    answer: "Bakı şəhərinə pulsuz çatdırılma. Regionlara sürətli kuryer xidməti ilə 2-5 iş günü ərzində çatdırılır.",
  },
];

function ChatBubble({ message, isUser, delay }: { message: string; isUser: boolean; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isUser
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "bg-muted text-foreground rounded-bl-sm"
        }`}
      >
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="border-b border-border last:border-0"
      data-testid={`faq-item-${index}`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between gap-4 text-left hover-elevate rounded-md px-2 -mx-2"
        data-testid={`button-faq-${index}`}
      >
        <span className="font-medium text-foreground">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-40 pb-4" : "max-h-0"
        }`}
      >
        <p className="text-muted-foreground text-sm px-2">{answer}</p>
      </div>
    </div>
  );
}

export function SupportSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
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

  const chatMessages = [
    { message: "Salam! DJI Mini 4 Pro haqqında məlumat almaq istəyirəm.", isUser: true },
    { message: "Salam! Sizə kömək etməyə hazırıq. Mini 4 Pro 249g çəkisi ilə qeydiyyat tələb etmir və 4K/60fps video çəkir.", isUser: false },
    { message: "Qiyməti nə qədərdir?", isUser: true },
    { message: "Mövcud qiymətlər üçün sizə zəng edə bilərikmi? Nömrənizi qeyd edin.", isUser: false },
  ];

  return (
    <section
      ref={sectionRef}
      id="support"
      className="py-24 lg:py-32 bg-background relative overflow-hidden"
      data-testid="section-support"
    >
      <div className="absolute inset-0 mesh-gradient opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Dəstək xidməti
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dron seçimi, texniki xidmət və problemlərin həlli üçün bizə yaza bilərsiniz.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="rounded-lg border border-border bg-card p-6 glassmorphism">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">DJI Dəstək</p>
                  <p className="text-xs text-green-500">Onlayn</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 min-h-[200px]">
                {isVisible &&
                  chatMessages.map((msg, index) => (
                    <ChatBubble
                      key={index}
                      message={msg.message}
                      isUser={msg.isUser}
                      delay={index * 600}
                    />
                  ))}
              </div>

              <Button 
                className="w-full neon-glow" 
                data-testid="button-live-support"
                onClick={() => setIsContactFormOpen(true)}
              >
                Canlı dəstəyə yaz
              </Button>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold text-foreground">Tez-tez verilən suallar</h3>
              </div>

              <div>
                {faqs.map((faq, index) => (
                  <FAQItem key={index} {...faq} index={index} />
                ))}
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <a
                href="tel:+994501234567"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover-elevate"
                data-testid="link-phone"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Zəng edin</p>
                  <p className="font-medium text-foreground">+994 50 123 45 67</p>
                </div>
              </a>

              <a
                href="mailto:info@djidrones.az"
                className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card hover-elevate"
                data-testid="link-email"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">E-poçt</p>
                  <p className="font-medium text-foreground">info@djidrones.az</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={() => setIsContactFormOpen(false)} 
      />
    </section>
  );
}
