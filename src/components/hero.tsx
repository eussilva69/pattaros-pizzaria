import Image from "next/image";
import type { CSSProperties } from "react";

import { hero } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { SplitText } from "./motion";
import { OpenStatus } from "./open-status";
import { StringLights } from "./string-lights";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

// Uma volta do letreiro: logo, selo girando, logo, selo girando (o mesmo selo do rodapé,
// na versão vermelha para aparecer sobre o creme).
// Duas voltas lado a lado fazem o laço sem emenda (a animação anda 50%).
function MarqueeGroup({ first = false }: { first?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-[3.5vw] pr-[3.5vw]">
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-[3.5vw]">
          <Image
            src="/brand/pattaros-wordmark.svg"
            alt=""
            width={990}
            height={170}
            loading="eager"
            // No celular, a primeira logo da faixa é o maior elemento da tela (LCP).
            fetchPriority={first && i === 0 ? "high" : undefined}
            className="h-[clamp(5rem,14vw,13.5rem)] w-auto"
          />
          <Image
            src="/brand/pattaros-logo.svg"
            alt=""
            width={160}
            height={160}
            loading="eager"
            className="spin size-[clamp(4.5rem,12vw,11.5rem)] shrink-0"
          />
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section id="topo" className="clouds relative overflow-hidden pb-16 md:pb-20">
      <StringLights />

      <div aria-hidden="true" className="load-rise overflow-hidden pt-[150px] md:pt-[200px]" style={delay(0.15)}>
        <div className="marquee" style={{ "--marquee-time": "40s" } as CSSProperties}>
          <MarqueeGroup first />
          <MarqueeGroup />
        </div>
      </div>

      <div className="wrap-wide mt-18 grid items-end gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-10">
        <div className="lg:order-2 lg:pl-10">
          <SplitText as="h1" mode="load" text={hero.title} className="title t-hero max-w-[12ch]" />
          <p className="lead load-rise mt-6 text-ink/80" style={delay(0.9)}>
            {hero.lead}
          </p>
          <div className="load-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={delay(1)}>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-red">
              <WhatsAppIcon />
              {hero.primary}
            </a>
            <a href={hero.secondary.href} className="font-medium uppercase underline decoration-2 underline-offset-[6px] hover:text-red">
              {hero.secondary.label}
            </a>
          </div>
          <div className="load-rise mt-7" style={delay(1.1)}>
            <OpenStatus />
          </div>
        </div>

        <div className="load-rise lg:order-1" style={delay(0.45)}>
          <div role="group" aria-label="Destaques da vitrine" className="w-full max-w-[26rem] rounded-[20px] bg-white p-2.5 shadow-[0_24px_50px_-30px_rgb(28_19_16/0.45)]">
            <div className="slides">
              {hero.slides.map((slide, i) => (
                <figure key={slide.name}>
                  <div className="relative aspect-[40/23] overflow-hidden rounded-xl bg-sand">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      preload={i === 0}
                      placeholder="blur"
                      sizes="(min-width: 640px) 396px, calc(100vw - 60px)"
                      className="object-cover"
                      style={{ objectPosition: slide.position }}
                    />
                  </div>
                  <figcaption className="flex items-baseline justify-between gap-4 px-1.5 pt-2.5 pb-1">
                    <span className="text-2xl font-medium tracking-tight">{slide.name}</span>
                    <span className="text-sm font-medium text-ink/70 uppercase">{slide.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
