import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Products } from "@/components/products";
import { Story } from "@/components/story";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip selection:bg-amber-400/30 selection:text-amber-50">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Products />
        <Story />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
