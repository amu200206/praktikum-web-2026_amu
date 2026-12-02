import { Bean, MessageCircle } from "lucide-react";
import { products, waLink } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/animated-card";
import { SectionHeading } from "@/components/section-heading";

function orderLink(productName: string) {
  return waLink(`Halo Kopi Lereng, saya ingin memesan ${productName}. Apakah stoknya tersedia?`);
}

export function Products() {
  return (
    <section id="produk" className="scroll-mt-20 border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Katalog"
            title={
              <>
                Pilihan sangrai untuk <span className="text-amber-400">tiap suasana</span>
              </>
            }
            description="Semua kopi disangrai mingguan. Pilih sesuai cara seduh favorit Anda, atau minta kami merekomendasikan."
          />
          <p className="text-sm text-muted-foreground md:max-w-56 md:text-right">
            Gratis ongkir area Malang · dikirim maksimal 3 hari setelah sangrai
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <AnimatedCard key={product.slug} delay={index * 0.08}>
              <Card className="h-full border border-white/10 bg-neutral-900/60 text-white ring-0 transition-colors hover:border-amber-400/40">
                <div className="relative mx-4 aspect-4/3 overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.32),rgba(120,53,15,0.18)_45%,transparent_70%)]">
                  <Bean
                    className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-amber-400/70"
                    strokeWidth={1.1}
                    aria-hidden="true"
                  />
                  {product.badge ? (
                    <Badge className="absolute top-3 left-3 bg-amber-400 text-[10px] font-semibold text-neutral-950">
                      {product.badge}
                    </Badge>
                  ) : null}
                  <span className="absolute right-3 bottom-3 rounded-full border border-white/15 bg-neutral-950/60 px-2.5 py-1 text-[10px] tracking-wide text-neutral-200 uppercase backdrop-blur-sm">
                    {product.roast}
                  </span>
                </div>

                <CardHeader className="gap-1">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-amber-400/90 uppercase">
                    {product.origin}
                  </p>
                  <CardTitle className="font-heading text-lg text-white">{product.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {product.notes.join(" · ")}
                  </CardDescription>
                </CardHeader>

                <CardContent className="mt-auto flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="border-white/15 text-[11px] text-neutral-300">
                    {product.weight}
                  </Badge>
                  <Badge variant="outline" className="border-white/15 text-[11px] text-neutral-300">
                    {product.bestFor}
                  </Badge>
                </CardContent>

                <CardFooter className="justify-between gap-2 border-white/10 bg-white/[0.03]">
                  <span className="font-heading text-base font-semibold text-white">{product.price}</span>
                  <Button
                    asChild
                    size="sm"
                    className="bg-amber-400/90 text-neutral-950 hover:bg-amber-300"
                  >
                    <a
                      href={orderLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Pesan ${product.name} via WhatsApp`}
                    >
                      <MessageCircle className="size-3.5" aria-hidden="true" />
                      Pesan
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
