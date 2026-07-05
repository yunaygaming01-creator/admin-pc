import { Cpu, MapPin, Phone, Mail, Send } from "lucide-react";

const companyLinks = ["Biz haqimizda", "Vakansiyalar", "Yangiliklar", "Hamkorlik"];
const helpLinks = ["Yetkazib berish", "Kafolat", "Qaytarish siyosati", "Ko'p so'raladigan savollar"];

export default function Footer() {
  return (
    <footer id="contact" className="pt-20 pb-8 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-premium-sm bg-red text-black shadow-glow">
                <Cpu size={18} strokeWidth={2.4} />
              </span>
              <span className="font-display font-bold text-[1.05rem]">
                ADMIN<span className="text-red">PC</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ink-muted">
              O&apos;zbekistondagi eng yirik kompyuter do&apos;koni. Gaming
              PC, komponentlar va aksessuarlar bo&apos;yicha ishonchli hamkor.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {["Telegram", "Instagram", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-9 w-9 place-items-center rounded-premium-sm glass hover:bg-red hover:text-white transition-colors"
                >
                  <Send size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-ink-faint mb-4">
              KOMPANIYA
            </p>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-ink-muted hover:text-red transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-ink-faint mb-4">
              YORDAM
            </p>
            <ul className="space-y-2.5">
              {helpLinks.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-sm text-ink-muted hover:text-red transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-ink-faint mb-4">
              ALOQA
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-ink-muted">
                <MapPin size={16} className="text-red shrink-0 mt-0.5" />
                Toshkent sh., Chilonzor tumani
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-muted">
                <Phone size={16} className="text-red shrink-0" />
                +998 71 200 00 00
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-muted">
                <Mail size={16} className="text-red shrink-0" />
                info@adminpc.uz
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} ADMIN PC. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-xs text-ink-faint">
            Ishlab chiqilgan <span className="text-red">♥</span> bilan Toshkentda
          </p>
        </div>
      </div>
    </footer>
  );
}
