import { paperClip } from "@/lib/jagged";

type Props = {
  seed: number;
  tilt?: number;
  className?: string;
  children: React.ReactNode;
};

// Pedaço de papel de balcão com as bordas rasgadas.
export function PaperNote({ seed, tilt = 0, className = "", children }: Props) {
  return (
    <div
      className={`bg-cream text-ink ${className}`}
      style={{ clipPath: paperClip(seed), rotate: `${tilt}deg` }}
    >
      {children}
    </div>
  );
}
