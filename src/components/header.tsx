import Image from "next/image";

import { nav, site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, MenuIcon, WhatsAppIcon } from "./icons";

// Sem componente cliente: o menu é um popover nativo e o script do layout
// fecha o painel ao clicar num link e liga a "pílula" ao rolar a página.
export function Header() {
  return (
    <header className="site-header load-drop">
      <div className="wrap-wide">
        <div className="header-bar">
          <a href="#topo" className="rounded-md py-1">
            <Image
              src="/brand/pattaros-wordmark.svg"
              alt="Pattaro's, voltar ao início"
              width={990}
              height={170}
              loading="eager"
              className="h-7 w-auto md:h-8"
            />
          </a>

          <div className="flex items-center gap-2">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-white min-h-12 max-sm:hidden">
              Pedir no WhatsApp
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              aria-label="Pedir no WhatsApp"
              className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-[0_0_0_1px_rgb(28_19_16/0.08)] sm:hidden"
            >
              <WhatsAppIcon className="size-6" />
            </a>
            <button
              type="button"
              popoverTarget="menu"
              aria-label="Abrir menu"
              className="grid size-12 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-red"
            >
              <MenuIcon className="size-6" />
            </button>
          </div>
        </div>
      </div>

      <div id="menu" popover="auto" className="menu-panel on-dark">
        <nav aria-label="Principal">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-2xl px-4 py-2.5 text-[1.75rem] font-semibold tracking-tight uppercase transition-colors hover:bg-white/10 hover:text-bulb"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-red mt-3 w-full">
          <WhatsAppIcon />
          Pedir no WhatsApp
        </a>
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener"
          className="mt-2 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium uppercase hover:text-bulb"
        >
          <InstagramIcon className="size-5" />
          {site.instagram.handle}
        </a>
      </div>
    </header>
  );
}
