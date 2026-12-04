import { useEffect, useRef } from "react";
import type { ViewableImage } from "../config";

type ImageModalProps = {
  items: ViewableImage[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

export default function ImageModal({ items, index, onClose, onChange }: ImageModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const hasMany = items.length > 1;
  const go = (step: number) => onChange((index + step + items.length) % items.length);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (hasMany && event.key === "ArrowRight") go(1);
      if (hasMany && event.key === "ArrowLeft") go(-1);
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Imagem ampliada: ${item.caption}`}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose}>
          Fechar <span aria-hidden="true">×</span>
        </button>
        <img key={item.src} className="modal__image" src={item.src} alt={item.alt} />
        <div className="modal__bar">
          {hasMany && (
            <button
              type="button"
              className="modal__nav"
              onClick={() => go(-1)}
              aria-label="Imagem anterior"
            >
              ←
            </button>
          )}
          <p className="modal__caption">
            {item.caption}
            {hasMany && (
              <span>
                {index + 1} / {items.length}
              </span>
            )}
          </p>
          {hasMany && (
            <button
              type="button"
              className="modal__nav"
              onClick={() => go(1)}
              aria-label="Próxima imagem"
            >
              →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
