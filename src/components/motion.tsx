import { Fragment, type CSSProperties, type ElementType } from "react";

type SplitTextProps = {
  as?: ElementType;
  text: string;
  className?: string;
  id?: string;
  /** `scroll`: letras aparecem desfocadas ao entrar na tela. `load`: sobem na abertura da página. */
  mode?: "scroll" | "load";
};

/**
 * Título quebrado em pedaços animáveis. Na rolagem, letra a letra (como no modelo);
 * na abertura da página, palavra a palavra, que custa bem menos ao celular enquanto
 * o resto da página ainda está carregando.
 * Leitores de tela leem o texto inteiro do `sr-only`; os pedaços ficam ocultos para eles.
 */
export function SplitText({ as: Tag = "h2", text, className = "", id, mode = "scroll" }: SplitTextProps) {
  const words = text.split(" ");

  return (
    <Tag
      id={id}
      className={mode === "load" ? `${className} words-load` : className}
      data-reveal={mode === "scroll" ? "letters" : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 && " "}
            <span className="word" style={mode === "load" ? ({ "--w": wi } as CSSProperties) : undefined}>
              {mode === "load"
                ? word
                : Array.from(word).map((ch, ci) => (
                    <span key={ci} className="ch">
                      {ch}
                    </span>
                  ))}
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Número que rola dígito a dígito quando entra na tela. Sem JS, mostra o valor final. */
export function Odometer({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="odo" data-reveal="odo">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(value).map((digit, i) => (
          <span key={i} className="odo-win">
            <span className="odo-col" data-d={digit} style={{ "--d": digit } as CSSProperties}>
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
        {suffix && <span>{suffix}</span>}
      </span>
    </span>
  );
}
