import { tornClip } from "@/lib/jagged";

type Props = {
  /** Fundo da seção que "rasga" por cima da vizinha. */
  color: "red" | "cream" | "ink";
  seed: number;
  /** `top`: a borda fica no topo da seção. `bottom`: invertida, na base. */
  side?: "top" | "bottom";
};

// As mesmas classes de fundo das seções: a rebarba do vermelho leva o grão junto,
// senão sai num vermelho mais claro que a seção.
const BACKGROUND: Record<Props["color"], string> = {
  red: "red-grain",
  cream: "bg-cream",
  ink: "bg-ink",
};

export function TornEdge({ color, seed, side = "top" }: Props) {
  return (
    <div
      aria-hidden="true"
      style={{ clipPath: tornClip(seed) }}
      className={`pointer-events-none absolute inset-x-0 z-10 h-4 md:h-6 ${BACKGROUND[color]} ${
        side === "top" ? "-top-[15px] md:-top-[23px]" : "-bottom-[15px] rotate-180 md:-bottom-[23px]"
      }`}
    />
  );
}
