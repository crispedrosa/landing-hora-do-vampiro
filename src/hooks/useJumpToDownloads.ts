import { useEffect } from "react";

/**
 * Links para #jogar: mostra a seção desde o título em telas altas e, em telas baixas,
 * rola apenas o necessário para que os botões de download fiquem visíveis.
 */
export default function useJumpToDownloads() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href="#jogar"]');
      const section = document.getElementById("jogar");
      const downloads = section?.querySelector<HTMLElement>(".downloads__list");
      if (!link || !section || !downloads) return;

      event.preventDefault();
      const header = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY - header;
      const downloadsBottom = downloads.getBoundingClientRect().bottom + window.scrollY;
      const top = Math.max(sectionTop, downloadsBottom - window.innerHeight + 32);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      history.pushState(null, "", "#jogar");
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
