import { menu, type MenuGroup, type MenuItem } from "@/content/site";
import { brl } from "@/lib/money";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { SplitText } from "./motion";

// Linha de cardápio: nome, pontilhado até o preço e a descrição embaixo.
function Item({ item }: { item: MenuItem }) {
  return (
    <>
      <div className="flex items-baseline gap-3">
        <span className="text-lg leading-snug font-medium">{item.name}</span>
        {item.price !== undefined && (
          <>
            <span aria-hidden="true" className="min-w-6 flex-1 border-b-2 border-dotted border-ink/25" />
            <span className="font-medium whitespace-nowrap tabular-nums">
              {brl(item.price)}
              {item.priceNote && ` ${item.priceNote}`}
            </span>
          </>
        )}
      </div>
      {item.description && <p className="mt-1 max-w-[46ch] leading-snug text-ink/70">{item.description}</p>}
    </>
  );
}

function Group({ group }: { group: MenuGroup }) {
  return (
    // `order` só vale no celular, onde as colunas somem e os grupos seguem menu.order.
    <div style={{ order: menu.order.indexOf(group) }}>
      <h3 id={`cardapio-${group.id}`} className="title t-card border-b-2 border-dashed border-red/35 pb-3 text-red">
        {group.title}
      </h3>
      <ul aria-labelledby={`cardapio-${group.id}`} className="mt-5 grid gap-4">
        {group.items.map((item) => (
          <li key={item.name}>
            <Item item={item} />
          </li>
        ))}
      </ul>
      {group.extra && (
        <div className="mt-5 rounded-2xl border-2 border-dashed border-red/35 px-5 py-4">
          <Item item={group.extra} />
        </div>
      )}
    </div>
  );
}

export function Menu() {
  return (
    <section id="cardapio" className="relative bg-cream pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="wrap text-center">
        <SplitText text={menu.title} className="title t-section" />
        <p className="lead mx-auto mt-5 text-balance text-ink/80">{menu.lead}</p>
      </div>

      <div className="wrap mt-12 md:mt-16">
        <div data-reveal="up" className="rough-b mx-auto max-w-[66rem] bg-white px-6 py-10 md:px-12 md:py-14">
          <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-16">
            {menu.columns.map((column, i) => (
              <div key={i} className="contents lg:flex lg:flex-col lg:gap-12">
                {column.map((group) => (
                  <Group key={group.id} group={group} />
                ))}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-red">
              <WhatsAppIcon />
              {menu.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
