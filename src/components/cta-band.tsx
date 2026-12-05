import Image from "next/image";

import { cta } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { SplitText } from "./motion";

// Foto de ponta a ponta com uma "janela" de papel rasgado e o cartão logo abaixo.
// A janela enquadra o meio das fatias. No celular a foto fica presa pela altura,
// então ela é ampliada 1,4x a partir de um ponto baixo para as fatias subirem até a janela.
export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <Image
        src={cta.photo.src}
        alt={cta.photo.alt}
        fill
        placeholder="blur"
        sizes="(max-width: 47.99rem) 210vw, 100vw"
        quality={70}
        className="-z-10 object-cover max-md:origin-[50%_83%] max-md:scale-[1.4]"
      />

      <div className="wrap flex justify-center pt-28 pb-32 md:pt-40 md:pb-44">
        <div className="w-full max-w-[34rem]" data-reveal="up">
          <div aria-hidden="true" className="rough-ring aspect-[16/9] bg-white" />
          {/* Sobe 10px sobre a base da janela para os dois papéis não deixarem fresta. */}
          <div className="rough-c -mt-2.5 bg-white px-7 pt-10 pb-11 text-center md:px-12">
            <SplitText text={cta.title} className="title t-section" />
            <p className="mx-auto mt-4 max-w-[34ch] text-lg text-balance">{cta.text}</p>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-red mt-7">
              <WhatsAppIcon />
              {cta.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
