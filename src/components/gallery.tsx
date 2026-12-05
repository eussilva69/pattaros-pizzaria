import Image from "next/image";

import { gallery, site } from "@/content/site";
import { InstagramIcon } from "./icons";
import { SplitText } from "./motion";
import { PaperNote } from "./paper-note";
import { TornEdge } from "./torn-edge";

const PHOTO_TILTS = [-2, 1.5, -1.5, 2];

export function Gallery() {
  return (
    <section id="quem-passou" className="on-dark relative isolate bg-ink pt-20 pb-28 text-white md:pt-28 md:pb-36">
      <TornEdge color="ink" seed={11} side="top" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={gallery.background}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          quality={60}
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink/90" />
      </div>

      <div className="wrap text-center">
        <div className="flex flex-col items-center gap-4">
          <PaperNote seed={7} tilt={-2} className="px-4 py-1.5 text-sm font-medium uppercase tracking-wide">
            {gallery.note}
          </PaperNote>
          <SplitText text={gallery.title} className="title t-section mx-auto max-w-[18ch] text-white" />
        </div>
      </div>

      <div className="wrap mt-12 md:mt-16">
        <div className="slider gap-4 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {gallery.photos.map((photo, i) => (
            <figure
              key={photo.alt}
              data-reveal="up"
              data-delay={i * 100}
              style={{ rotate: `${PHOTO_TILTS[i % PHOTO_TILTS.length]}deg` }}
              className="rough-a flex flex-col bg-paper p-3 text-ink"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 260px, (min-width: 768px) 44vw, 88vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1 pb-1 text-center text-sm font-medium">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div
          data-reveal="up"
          data-delay={160}
          className="rough-b mx-auto mt-14 max-w-[42rem] bg-cream p-7 text-center text-ink md:mt-16 md:p-10"
        >
          <h3 className="title t-card text-[1.75rem]">{gallery.follow.title}</h3>
          <p className="mx-auto mt-3 max-w-[44ch] leading-relaxed">{gallery.follow.text}</p>
          <p className="mt-4 font-mono text-sm uppercase tracking-wider text-red">{gallery.follow.signoff}</p>
          <a href={site.instagram.url} target="_blank" rel="noopener" className="btn btn-red mt-6">
            <InstagramIcon />
            {gallery.follow.button}
          </a>
        </div>
      </div>
    </section>
  );
}
