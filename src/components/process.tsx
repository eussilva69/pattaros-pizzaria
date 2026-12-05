import Image from "next/image";

import { process } from "@/content/site";
import { SplitText } from "./motion";

export function Process() {
  return (
    <section id="massa" className="red-grain on-red relative pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="wrap text-center">
        <SplitText text={process.title} className="title t-section mx-auto max-w-[16ch]" />
      </div>

      <ol className="wrap mt-12 md:mt-16">
        {process.steps.map((step, i) => (
          <li
            key={step.title}
            data-reveal="up"
            data-delay={i * 100}
            className="step grid gap-5 border-t border-dashed border-white/45 py-7 last:border-b md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1.15fr)] md:items-center md:gap-8"
          >
            <div>
              <h3 className="text-[clamp(1.6rem,2.6vw,2rem)] leading-tight font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-[40ch] leading-relaxed">{step.text}</p>
            </div>
            <span className="font-mono text-sm max-md:order-first" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="strip relative h-28 overflow-hidden rounded-xl md:h-32">
              <Image
                src={step.photo.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 620px, 92vw"
                className="object-cover"
                style={{ objectPosition: step.photo.position }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
