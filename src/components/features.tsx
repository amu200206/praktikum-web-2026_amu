import { features, highlights } from "@/data/content";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/animated-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Features() {
  return (
    <section id="tentang" className="scroll-mt-20 border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Tentang Kami"
              title={
                <>
                  Ditanam di ketinggian, <span className="text-amber-400">diolah dengan sabar</span>.
                </>
              }
              description="Kopi Lereng dimulai pada 2019 dari satu kebun keluarga seluas 0,8 hektar. Kini kami bekerja bersama 12 petani mitra di lereng Arjuno untuk membawa kopi yang jujur ke meja Anda."
            />

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Kami percaya secangkir kopi yang baik bukan soal mesin mahal, tapi soal cherry yang
                dipetik tepat waktu dan proses yang tidak terburu-buru. Karena itu setiap kemasan
                mencantumkan tanggal sangrai, nama petani, dan ketinggian kebunnya.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.text}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-neutral-200"
                    >
                      <Icon className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
                      {item.text}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <AnimatedCard key={feature.title} delay={index * 0.08}>
                  <Card className="h-full border border-white/10 bg-neutral-900/60 text-white ring-0 transition-colors hover:border-amber-400/40">
                    <CardHeader>
                      <span className="mb-1 flex size-10 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10">
                        <Icon className="size-5 text-amber-400" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base text-white">{feature.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
