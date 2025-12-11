import { SiFacebook, SiInstagram, SiYoutube, SiTelegram } from "react-icons/si";

const footerLinks = {
  company: [
    { label: "Haqqımızda", href: "#about" },
    { label: "Komandamız", href: "#" },
    { label: "Karyera", href: "#" },
  ],
  products: [
    { label: "Mavic Series", href: "#products" },
    { label: "Mini Series", href: "#products" },
    { label: "Air Series", href: "#products" },
    { label: "Aksesuarlar", href: "#products" },
  ],
  support: [
    { label: "Dəstək mərkəzi", href: "#support" },
    { label: "Zəmanət", href: "#" },
    { label: "Təmir xidməti", href: "#" },
    { label: "FAQ", href: "#support" },
  ],
  contact: [
    { label: "Əlaqə", href: "#support" },
    { label: "Ünvanımız", href: "#" },
    { label: "İş saatları", href: "#" },
  ],
};

const socialLinks = [
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiYoutube, href: "#", label: "YouTube" },
  { icon: SiTelegram, href: "#", label: "Telegram" },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative py-16 lg:py-20 bg-muted/50 overflow-hidden"
      data-testid="section-footer"
    >
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center neon-glow">
                <span className="text-primary-foreground font-bold text-lg">D</span>
              </div>
              <span className="font-bold text-xl text-foreground">DJI.az</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Azərbaycanda DJI dronlarının rəsmi distribütoru. Peşəkar həllər və etibarlı xidmət.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover-elevate transition-colors"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Haqqımızda</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Məhsullar</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Dəstək</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Əlaqə</h4>
            <ul className="space-y-2">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              &copy; 2025 DJI Rəsmi Distribyutor – Bütün hüquqlar qorunur.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Məxfilik Siyasəti
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                İstifadə Şərtləri
              </a>
              <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
}
