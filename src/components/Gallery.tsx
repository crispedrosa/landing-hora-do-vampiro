import type { MediaEntry } from "../config";

type GalleryProps = {
  items: MediaEntry[];
  onOpen: (src: string) => void;
};

export default function Gallery({ items, onOpen }: GalleryProps) {
  return (
    <div className="gallery">
      {items.map((item) => (
        <figure key={item.caption} className="gallery__item" data-reveal>
          {item.src ? (
            <button
              type="button"
              className="shot"
              onClick={() => onOpen(item.src as string)}
              aria-label={`Ampliar imagem: ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          ) : (
            <div
              className="shot shot--placeholder"
              role="img"
              aria-label={`Espaço reservado: ${item.caption}`}
            >
              <span>Screenshot a inserir</span>
            </div>
          )}
          <figcaption>{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
