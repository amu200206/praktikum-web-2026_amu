"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Coffee, Menu, X } from "lucide-react";
import { brand, navItems } from "@/data/content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#beranda" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-lg bg-amber-400/15 ring-1 ring-amber-400/30 transition-colors group-hover:bg-amber-400/25">
            <Coffee className="size-5 text-amber-400" aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-white">
            {brand.name}
            <span className="text-amber-400">{brand.suffix}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            className="bg-amber-400 font-semibold text-neutral-950 hover:bg-amber-300"
          >
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              Pesan Sekarang
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-md border border-white/10 text-white transition-colors hover:bg-white/5 md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="menu-mobile"
            key="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Navigasi mobile">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm text-muted-foreground transition-colors",
                    "hover:bg-white/5 hover:text-white",
                  )}
                >
                  {item.label}
                </a>
              ))}
              <Button
                asChild
                className="mt-2 bg-amber-400 font-semibold text-neutral-950 hover:bg-amber-300"
                onClick={() => setOpen(false)}
              >
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
                  Pesan Sekarang
                </a>
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
