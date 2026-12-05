import Image from "next/image";
import type { CSSProperties } from "react";

import { nav, site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, PinIcon, WhatsAppIcon } from "./icons";
import { TornEdge } from "./torn-edge";

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-[3.5vw] pr-[3.5vw]">
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-[3.5vw]">
          <Image
            src="/brand/pattaros-wordmark-creme.svg"
            alt=""
            width={990}
            height={170}
            className="h-[clamp(4.5rem,13vw,12rem)] w-auto"
          />
          <Image
            src="/brand/pattaros-logo-creme.svg"
            alt=""
            width={160}
            height={160}
            className="spin size-[clamp(4rem,11vw,10rem)] shrink-0"
          />
        </div>
      ))}
    </div>
  );
}

const social = "grid size-11 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white hover:text-red";
const link = "py-1 font-medium underline-offset-4 hover:underline";
const col = "px-5 py-10 md:px-8 md:py-12";

export function Footer() {
  return (
    <footer className="red-grain on-red relative">
      <TornEdge color="red" seed={19} />

      <div aria-hidden="true" className="overflow-hidden pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="marquee" style={{ "--marquee-time": "46s" } as CSSProperties}>
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>

      {/* Grade com linhas tracejadas: no celular cada coluna fecha com a própria borda de baixo. */}
      <div className="border-t border-dashed border-white/55 lg:border-b">
        <div className="wrap-wide grid px-0! md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] [&>*]:border-dashed [&>*]:border-white/55 max-lg:[&>*]:border-b md:[&>*+*]:border-l max-lg:md:[&>*:nth-child(3)]:border-l-0">
          <div className={`${col} flex flex-col`}>
            <h2 className="text-[1.75rem] leading-tight font-medium tracking-tight">Ficou com dúvida?</h2>
            <p className="mt-3 max-w-[32ch]">Chama no WhatsApp ou manda uma mensagem no Instagram.</p>
            <ul className="mt-6 flex gap-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className={social}>
                  <WhatsAppIcon className="size-5" />
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener" aria-label="Instagram" className={social}>
                  <InstagramIcon className="size-5" />
                </a>
              </li>
              <li>
                <a href={site.maps.url} target="_blank" rel="noopener" aria-label="Google Maps" className={social}>
                  <PinIcon className="size-5" />
                </a>
              </li>
            </ul>
            <Image
              src="/brand/pattaros-wordmark-creme.svg"
              alt=""
              width={990}
              height={170}
              className="mt-12 h-auto w-full max-w-[22rem] lg:mt-auto lg:pt-16"
            />
          </div>

          <nav aria-label="Rodapé" className={col}>
            <h2 className="text-[1.75rem] leading-tight font-medium tracking-tight">No site</h2>
            <ul className="mt-5 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`${col} flex flex-col`}>
            <h2 className="text-[1.75rem] leading-tight font-medium tracking-tight">Onde fica</h2>
            <ul className="mt-5 space-y-2">
              <li>{site.city}</li>
              <li>
                <a href={site.maps.url} target="_blank" rel="noopener" className={link}>
                  Abrir no Google Maps
                </a>
              </li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener" className={link}>
                  {site.instagram.handle}
                </a>
              </li>
            </ul>
            <p className="mt-10 font-medium lg:mt-auto">
              WhatsApp:{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener" className="underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
            </p>
          </div>

          <div className={`${col} flex flex-col`}>
            <h2 className="text-[1.75rem] leading-tight font-medium tracking-tight">Horários</h2>
            <dl className="mt-5 space-y-2 font-medium">
              <div>
                <dt className="inline">Quarta a sábado: </dt>
                <dd className="inline">12h às 23h</dd>
              </div>
              <div>
                <dt className="inline">Domingo: </dt>
                <dd className="inline">18h às 23h</dd>
              </div>
              <div className="font-normal">
                <dt className="inline">Segunda e terça: </dt>
                <dd className="inline">fechado</dd>
              </div>
            </dl>
            <div className="mt-10 text-sm lg:mt-auto">
              <p>© 2026 Pattaro&apos;s pizza &amp; slice.</p>
              <a href="#topo" className="mt-1 inline-block font-medium underline-offset-4 hover:underline">
                Voltar ao topo
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="h-10 md:h-14" />
    </footer>
  );
}
