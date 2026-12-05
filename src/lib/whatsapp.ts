export const WHATSAPP_NUMBER = "5511969143860";

const DEFAULT_MESSAGE = "Oi, Pattaro's! Quero fazer um pedido.";

export function whatsappLink(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
