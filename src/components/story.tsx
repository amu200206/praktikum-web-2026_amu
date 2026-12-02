import { Quote } from "lucide-react";
import { processSteps } from "@/data/content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Story() {
  return (
    <section id="cerita" className="relative scroll-mt-20 overflow-hidden border-t border-white/5 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 size-96 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Cerita & Proses"
              title={
                <>
                  Dari lereng ke cangkir, <span className="text-amber-400">tiga langkah</span> yang
                  kami jaga
                </>
              }
              description="Tidak ada jalan pintas. Setiap tahap dikerjakan oleh orang yang mengenal kebunnya sendiri."
            />

            <Reveal delay={0.1}>
              <blockquote className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5">
                <Quote className="size-5 text-amber-400" aria-hidden="true" />
                <p className="mt-3 font-heading text-lg leading-relaxed text-neutral-100">
                  &ldquo;Kopi yang enak itu dimulai jauh sebelum diseduh. Ia dimulai dari pagi yang
                  tenang di kebun.&rdquo;
                </p>
                <footer className="mt-4 text-sm text-muted-foreground">
                  Pak Sutrisno — petani mitra, Ngabab
                </footer>
              </blockquote>
            </Reveal>
          </div>

          <ol className="relative space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-4 bottom-4 left-5 hidden w-px bg-gradient-to-b from-amber-400/50 via-white/10 to-transparent sm:block"
            />
            {processSteps.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <Reveal delay={index * 0.1} direction="right">
                    <div className="relative flex gap-4 rounded-2xl border border-white/10 bg-neutral-900/50 p-5 transition-colors hover:border-amber-400/30 sm:pl-6">
                      <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-amber-400/30 bg-neutral-950">
                        <Icon className="size-4.5 text-amber-400" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-amber-400/80">{item.step}</span>
                          <h3 className="font-heading text-base font-semibold text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
