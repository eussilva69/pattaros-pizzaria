import Image from "next/image";

import { site, visit } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { HoursList } from "./hours-list";
import { PinIcon, WhatsAppIcon } from "./icons";
import { SplitText } from "./motion";
import { OpenStatus } from "./open-status";
import { TornEdge } from "./torn-edge";

export function Visit() {
  return (
    <section id="visite" className="relative bg-cream pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="wrap text-center">
        <SplitText text={visit.title} className="title t-section mx-auto max-w-[16ch]" />
      </div>

      <div className="wrap mt-12 grid gap-6 md:mt-16 lg:grid-cols-2 lg:gap-8">
        <article data-reveal="up" className="rough-a flex flex-col bg-white p-5 text-center md:p-10">
          {/* No desktop a foto cresce para o card ter a altura do vizinho (mapa + horários). */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[20rem] lg:flex-1">
            <Image
              src={visit.storefront.src}
              alt={visit.storefront.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
          </div>
          <h3 className="title t-card mt-7 text-[1.75rem]">{visit.place}</h3>
          <p className="mx-auto mt-3 max-w-[40ch] leading-relaxed">{visit.text}</p>
          <div className="flex flex-col items-center gap-5 pt-7">
            <OpenStatus />
            <a href={site.maps.url} target="_blank" rel="noopener" className="btn btn-red">
              <PinIcon />
              {visit.directions}
            </a>
          </div>
        </article>

        <article data-reveal="up" data-delay={120} className="rough-b flex flex-col bg-white p-5 md:p-10">
          <div className="overflow-hidden rounded-xl bg-sand">
            <iframe
              src={site.maps.embed}
              title="Mapa com a localização da Pattaro's em Arujá"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[260px] w-full md:h-[300px]"
            />
          </div>
          <h3 className="title t-card mt-7 text-center text-[1.75rem]">{visit.hoursTitle}</h3>
          <div className="mt-5">
            <HoursList />
          </div>
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-ink mx-auto mt-7">
            <WhatsAppIcon />
            {visit.whatsapp}
          </a>
        </article>
      </div>

      <TornEdge color="cream" seed={13} side="bottom" />
    </section>
  );
}
