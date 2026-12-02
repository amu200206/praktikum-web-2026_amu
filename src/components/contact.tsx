"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { contactChannels, socialLinks } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <section id="kontak" className="scroll-mt-20 border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Kontak"
              title={
                <>
                  Mampir ke roastery, atau <span className="text-amber-400">sapa kami</span> dari jauh
                </>
              }
              description="Kami senang bercerita soal kopi. Untuk pesanan grosir, kafe, atau sekadar bertanya soal seduhan, gunakan kanal di bawah ini."
            />

            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-4">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;
                  const content = (
                    <>
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10">
                        <Icon className="size-4.5 text-amber-400" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs tracking-wide text-muted-foreground uppercase">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block text-sm text-neutral-100">{channel.value}</span>
                      </span>
                    </>
                  );

                  return (
                    <li key={channel.label}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.href.startsWith("http") ? "_blank" : undefined}
                          rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="flex items-start gap-3 rounded-xl px-1 py-1 transition-colors hover:text-amber-200"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3 px-1 py-1">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <Separator className="my-8 bg-white/10" />
              <div className="flex flex-wrap items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <Button
                      key={social.label}
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-white/15 bg-white/[0.03] text-neutral-200 hover:bg-white/10 hover:text-white"
                    >
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                        {social.label}
                      </a>
                    </Button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" delay={0.1}>
            <Card className="border border-white/10 bg-neutral-900/60 text-white ring-0">
              <CardHeader className="gap-1">
                <CardTitle className="font-heading text-xl text-white">Kirim pesan</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Isi formulir, kami balas maksimal 1×24 jam pada hari kerja.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="nama" className="text-sm font-medium text-neutral-200">
                        Nama
                      </label>
                      <Input
                        id="nama"
                        name="nama"
                        placeholder="Nama lengkap"
                        required
                        autoComplete="name"
                        className="border-white/15 bg-white/[0.04] text-white placeholder:text-neutral-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="kontak" className="text-sm font-medium text-neutral-200">
                        Email / WhatsApp
                      </label>
                      <Input
                        id="kontak"
                        name="kontak"
                        placeholder="nama@email.com"
                        required
                        autoComplete="email"
                        className="border-white/15 bg-white/[0.04] text-white placeholder:text-neutral-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="pesan" className="text-sm font-medium text-neutral-200">
                      Pesan
                    </label>
                    <Textarea
                      id="pesan"
                      name="pesan"
                      placeholder="Saya ingin bertanya tentang..."
                      required
                      rows={4}
                      className="min-h-28 border-white/15 bg-white/[0.04] text-white placeholder:text-neutral-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="h-10 w-full bg-amber-400 font-semibold text-neutral-950 hover:bg-amber-300"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    Kirim Pesan
                  </Button>

                  <div aria-live="polite" className="min-h-5">
                    {sent ? (
                      <p className="flex items-center gap-2 text-sm text-amber-300">
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        Terima kasih! Pesan Anda sudah tersimpan, kami akan segera membalas.
                      </p>
                    ) : null}
                  </div>

                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Formulir ini masih bersifat demo untuk keperluan praktikum, belum terhubung ke
                    layanan pengirim pesan.
                  </p>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
