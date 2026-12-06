const formatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 15 → "R$ 15,00" (o espaço não quebra, então o preço nunca se parte em duas linhas). */
export function brl(value: number): string {
  return formatter.format(value);
}
