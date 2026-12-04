import { useEffect, useRef, type RefObject } from "react";

/**
 * Progresso da rolagem dentro de uma seção alta com um palco "sticky": 0 quando o topo da
 * seção chega no topo da tela, 1 quando o fim dela chega no fim da tela.
 * Escreve o valor na variável CSS --p da seção (as animações leem dela, sem re-render)
 * e chama `aoMudar` a cada quadro em que o valor muda.
 */
export default function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  aoMudar?: (p: number) => void,
) {
  const callback = useRef(aoMudar);
  callback.current = aoMudar;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let quadro = 0;
    let ultimo = -1;
    const medir = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      const curso = Math.max(r.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-r.top / curso, 0), 1);
      if (Math.abs(p - ultimo) < 0.0005) return;
      ultimo = p;
      el.style.setProperty("--p", p.toFixed(4));
      callback.current?.(p);
    };
    const pedir = () => {
      if (!quadro) quadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, [ref]);
}
