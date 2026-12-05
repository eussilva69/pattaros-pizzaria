import Image from "next/image";

import { about } from "@/content/site";
import { Odometer, SplitText } from "./motion";

const ROUGH = ["rough-a", "rough-b", "rough-c"];

export function About() {
  return (
    <section id="a-casa" className="red-grain on-red relative pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="wrap text-center">
        <SplitText text={about.title} className="title t-section mx-auto max-w-[20ch]" />
      </div>

      <div className="wrap mt-12 grid gap-4 md:mt-16 lg:grid-cols-[1fr_1.35fr_1fr] lg:gap-5">
        <ul className="grid gap-4 lg:order-2">
          {about.stats.map((stat, i) => (
            <li
              key={stat.label}
              data-reveal="up"
              data-delay={i * 120}
              className={`${ROUGH[i]} flex items-center justify-between gap-6 bg-paper px-7 py-7 text-ink md:px-10 md:py-9`}
            >
              <span className="text-[clamp(3rem,5vw,4rem)] leading-none font-medium tracking-tight">
                <Odometer value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="max-w-[15ch] text-right text-lg leading-snug">{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-4 lg:contents">
          {[about.photoLeft, about.photoRight].map((photo, i) => (
            <figure
              key={photo.alt}
              data-reveal="up"
              data-delay={i * 160}
              className={`relative aspect-[3/4] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[30rem] ${i === 0 ? "lg:order-1" : "lg:order-3"}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 300px, 45vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
