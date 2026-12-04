import { useEffect, useRef } from "react";
import { media } from "../config";

// Deslocamento máximo das pupilas, em % do tamanho da camada dos olhos.
const MAX_X = 12;
const MAX_Y = 50;

/** Ilustração de Neville cujos olhos acompanham o ponteiro. */
export default function Neville() {
  const eyesRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const eyes = eyesRef.current;
    if (!eyes || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = eyes.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        // Quanto mais longe o ponteiro, mais os olhos chegam ao limite.
        const strength = Math.min(distance / 220, 1);
        const x = (dx / distance) * strength * MAX_X;
        const y = (dy / distance) * strength * MAX_Y;
        eyes.style.transform = `translate(${x}%, ${y}%)`;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="neville" role="img" aria-label={media.neville.alt}>
      <img className="neville__body" src={media.neville.body} alt="" />
      <img ref={eyesRef} className="neville__eyes" src={media.neville.eyes} alt="" />
    </div>
  );
}
