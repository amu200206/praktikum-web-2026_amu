import Image from "next/image";
import { ArrowRight, Coffee, Sparkles, Star } from "lucide-react";
import { brand, heroStats } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/aceternity/spotlight";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";
import { Reveal } from "@/components/motion/reveal";

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden scroll-mt-20">
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-64" fill="#fbbf24" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.14),transparent_55%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28">
        <div className="relative z-10">
          <Reveal>
            <Badge
              variant="outline"
              className="mb-6 gap-2 border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-[11px] font-medium tracking-wide text-amber-200"
            >
              <Sparkles className="size-3.5" aria-hidden="true" />
              Panen November 2026 · 100% kopi Nusantara
            </Badge>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-heading text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
              Kopi dari lereng, untuk seduhan yang{" "}
              <AnimatedGradientText>bercerita</AnimatedGradientText>.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {brand.name} mengolah arabika dan robusta dari kebun keluarga di ketinggian 1.200 mdpl
              Gunung Arjuno. Dipetik merah, disangrai dalam batch kecil, dan dikirim segar ke cangkir
              Anda.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-11 bg-amber-400 px-5 text-sm font-semibold text-neutral-950 hover:bg-amber-300"
              >
                <a href="#produk">
                  Lihat Produk
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 border-white/15 bg-white/5 px-5 text-sm text-white hover:bg-white/10 hover:text-white"
              >
                <a href="#cerita">Cerita Kami</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-heading text-xl font-semibold text-white sm:text-2xl">
                    {stat.value}
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal direction="right" delay={0.15} className="relative z-10">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="relative aspect-3/4 overflow-hidden rounded-3xl ring-1 ring-white/15">
              <Image
                src="/images/hero-kopi.jpg"
                alt="Secangkir kopi hitam di atas meja kayu gelap dengan biji kopi sangrai"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-neutral-950/70 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm text-white">
                  <Coffee className="size-4 text-amber-400" aria-hidden="true" />
                  Roasted to order
                </div>
                <div className="flex items-center gap-1 text-sm text-amber-300">
                  <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  4,9
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-3 hidden rotate-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs font-medium text-amber-200 backdrop-blur-md sm:block">
              Batch #48 · Medium roast
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
