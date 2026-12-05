"use client";

import { useRef } from "react";

import { nav } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

// Menu do celular com a Popover API: Esc e toque fora já fecham sozinhos.
export function MobileMenu() {
  const panel = useRef<HTMLDivElement>(null);
  const close = () => panel.current?.hidePopover();

  return (
    <>
      <button
        type="button"
        popoverTarget="menu"
        className="grid size-12 place-items-center rounded-full bg-ink text-cream lg:hidden"
        aria-label="Abrir menu"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <div
        id="menu"
        ref={panel}
        popover="auto"
        className="inset-x-4 top-[88px] bottom-auto m-0 w-auto rounded-[28px] border border-ink/10 bg-cream p-3 text-ink shadow-2xl backdrop:bg-ink/40"
      >
        <nav aria-label="Menu">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="display block rounded-2xl px-4 py-3 text-[1.75rem] hover:bg-red hover:text-cream"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={whatsappLink()} target="_blank" rel="noopener" onClick={close} className="btn btn-red mt-2 w-full">
          <WhatsAppIcon />
          Pedir no WhatsApp
        </a>
      </div>
    </>
  );
}
