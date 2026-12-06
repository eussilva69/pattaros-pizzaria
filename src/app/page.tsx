import { About } from "@/components/about";
import { CtaBand } from "@/components/cta-band";
import { Flavors } from "@/components/flavors";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Menu } from "@/components/menu";
import { Process } from "@/components/process";
import { Visit } from "@/components/visit";

export default function Home() {
  return (
    <>
      <a
        href="#a-casa"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <div aria-hidden="true" className="checker" />
        <About />
        <Flavors />
        <Menu />
        <div aria-hidden="true" className="checker" />
        <Process />
        <Gallery />
        <Visit />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
