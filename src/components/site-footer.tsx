import { Coffee } from "lucide-react";
import { brand, navItems, socialLinks } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <a href="#beranda" className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-amber-400/15 ring-1 ring-amber-400/30">
                <Coffee className="size-4 text-amber-400" aria-hidden="true" />
              </span>
              <span className="font-heading text-base font-semibold text-white">
                {brand.name}
                <span className="text-amber-400">{brand.suffix}</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-muted-foreground">{brand.tagline}.</p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-neutral-300 uppercase">
              Jelajahi
            </h2>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-amber-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.18em] text-neutral-300 uppercase">
              Terhubung
            </h2>
            <ul className="mt-3 space-y-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-amber-300"
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {brand.name}. Semua hak dilindungi.
          </p>
          <p>Dibangun dengan Next.js 16, shadcn/ui, dan Motion.</p>
        </div>
      </div>
    </footer>
  );
}
