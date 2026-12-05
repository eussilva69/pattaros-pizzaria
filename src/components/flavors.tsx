import Image from "next/image";
import type { CSSProperties } from "react";

import { flavors } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, SliceIcon } from "./icons";
import { SplitText } from "./motion";
import { TornEdge } from "./torn-edge";

const script = (word: "pizza" | "slice") =>
  ({ "--src": `url("/brand/script-${word}.svg")` }) as CSSProperties;

export function Flavors() {
  return (
    <section id="vitrine" className="relative bg-cream">
      <TornEdge color="cream" seed={7} />

      <div className="wrap-wide grid lg:grid-cols-2">
        <div className="py-20 md:py-28 lg:pr-14 xl:pl-10">
          <SplitText text={flavors.title} className="title t-section max-w-[12ch]" />
          <p className="lead mt-5 text-ink/80">{flavors.lead}</p>

          <ul className="mt-10 grid max-w-[31rem] gap-5">
            {flavors.items.map((item, i) => {
              const featured = i === 0;
              const isQuestion = i === flavors.items.length - 1;
              return (
                <li
                  key={item.name}
                  data-reveal="up"
                  data-delay={i * 110}
                  className={
                    featured
                      ? "rough-c on-red bg-red p-7 text-white md:p-8"
                      : "rounded-2xl border-2 border-dashed border-red/35 bg-paper/60 p-7 md:p-8"
                  }
                >
                  <h3 className={`title t-card flex items-center gap-2.5 ${featured ? "" : "text-red"}`}>
                    <SliceIcon className="size-6 flex-none" />
                    {item.name}
                  </h3>
                  <p className="mt-3 leading-relaxed">{item.description}</p>
                  <div className={`mt-6 flex items-center justify-between gap-4 ${featured ? "" : "text-red"}`}>
                    <span className="font-medium">{item.price ?? (isQuestion ? "" : flavors.sizes)}</span>
                    <a href={whatsappLink(item.message)} target="_blank" rel="noopener" className="link-arrow">
                      {isQuestion ? flavors.ask : flavors.order}
                      <span className="sr-only"> {item.name} no WhatsApp</span>
                      <ArrowIcon />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative isolate flex min-h-[34rem] items-center justify-center overflow-hidden bg-peach px-6 py-24 text-peach-deep max-lg:-mx-5 md:max-lg:-mx-8">
          <span aria-hidden="true" className="script-word absolute inset-x-[4%] top-[5%] aspect-[920/315]" style={script("pizza")} />
          <span aria-hidden="true" className="script-word absolute inset-x-[10%] bottom-[5%] aspect-[646/284]" style={script("slice")} />

          <div className="relative w-[min(21rem,78%)]" data-reveal="up">
            <figure className="rough-a relative aspect-[4/5] -rotate-3 bg-paper p-3 shadow-[0_30px_50px_-30px_rgb(28_19_16/0.5)]">
              <div className="relative h-full overflow-hidden">
                <Image
                  src={flavors.photo.src}
                  alt={flavors.photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 336px, 78vw"
                  className="object-cover"
                />
              </div>
            </figure>
            <Image
              src="/brand/pattaros-logo.svg"
              alt=""
              width={160}
              height={160}
              className="scroll-spin absolute -bottom-10 -left-8 size-28 drop-shadow-[0_12px_16px_rgb(28_19_16/0.35)] md:-left-14 md:size-36"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
