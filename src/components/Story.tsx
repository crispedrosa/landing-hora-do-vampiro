import { useEffect, useRef, useState } from "react";
import { historia } from "../config";
import useScrollProgress from "../hooks/useScrollProgress";

// Mesmo ritmo da legenda da introdução do jogo (scripts/introducao.gd).
const LETRAS_POR_SEGUNDO = 22;
const PAUSA_VIRGULA = 180; // ms depois de vírgula
const PAUSA_PONTO = 380; // ms depois de ponto, ! ou ?
const PAUSA_RETICENCIAS = 260; // ms por pontinho de "..."
// Rolagem: cada quadro chega voando e assenta na página; no fim a página inteira acende.
const BRILHO_NO_FIM = 0.6; // quanto de rolagem (em "quadros") a página leva para acender no fim
const TROCA_LEGENDA = 0.4; // a legenda troca quando o quadro novo já chegou 40%

function pausaDepois(texto: string, i: number) {
  const c = texto[i];
  if (c === ".") return texto[i + 1] === "." || texto[i - 1] === "." ? PAUSA_RETICENCIAS : PAUSA_PONTO;
  if (c === "!" || c === "?") return PAUSA_PONTO;
  if (c === ",") return PAUSA_VIRGULA;
  return 1000 / LETRAS_POR_SEGUNDO;
}

const semMovimento = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Legenda digitada letra por letra quando aparece na tela, com o cursor "_" piscando. */
function Fala({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [mostradas, setMostradas] = useState(() => (semMovimento() ? texto.length : 0));
  const [comecou, setComecou] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setComecou(true);
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!comecou || mostradas >= texto.length) return;
    const t = window.setTimeout(() => setMostradas((n) => n + 1), pausaDepois(texto, mostradas - 1));
    return () => window.clearTimeout(t);
  }, [comecou, mostradas, texto]);

  const completo = mostradas >= texto.length;
  return (
    // Clique ou toque completa a frase na hora, como no jogo.
    <p ref={ref} className="fala" onClick={() => setMostradas(texto.length)}>
      <span className="visually-hidden">{texto}</span>
      {/* O texto inteiro (invisível) reserva o espaço: a caixa já nasce do tamanho final. */}
      <span aria-hidden="true" className="fala__fantasma">
        {texto}
      </span>
      <span aria-hidden="true" className="fala__texto">
        {texto.slice(0, mostradas)}
        <span className={`fala__cursor${completo ? " is-fim" : ""}`}>_</span>
      </span>
    </p>
  );
}

/** A introdução do jogo como um quadrinho que se monta enquanto a pessoa rola a página. */
export default function Story() {
  const secao = useRef<HTMLElement>(null);
  const [atual, setAtual] = useState(0);
  const total = historia.length;
  const parado = semMovimento();

  useScrollProgress(secao, (p) => {
    // t = 1 → o 1º quadro já está na página; t = total → o último chegou; depois, acende tudo.
    const t = 1 + p * (total - 1 + BRILHO_NO_FIM);
    secao.current?.style.setProperty("--t", t.toFixed(4));
    setAtual(Math.min(total - 1, Math.max(0, Math.floor(t - TROCA_LEGENDA))));
  });

  if (parado) {
    // Sem animação (preferência do sistema): o quadrinho em lista, cada quadro com a sua fala.
    return (
      <section id="historia" className="section" aria-labelledby="historia-titulo">
        <div className="container">
          <h2 id="historia-titulo" className="historia__titulo">
            Toda noite, ele chama meu nome.
          </h2>
          <ol className="historia-lista">
            {historia.map((q) => (
              <li key={q.src}>
                <img src={q.src} alt={q.alt} loading="lazy" />
                <Fala texto={q.fala} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      id="historia"
      ref={secao}
      className="historia"
      aria-labelledby="historia-titulo"
      style={{ ["--n" as string]: total }}
    >
      <div className="historia__palco container">
        <div className="historia__lado">
          <h2 id="historia-titulo" className="historia__titulo">
            Toda noite, ele chama meu nome.
          </h2>
          <p className="historia__contador" aria-hidden="true">
            <span>{String(atual + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </p>
          <div aria-live="polite">
            <Fala key={atual} texto={historia[atual].fala} />
          </div>
        </div>
        <div className="historia__pagina">
          {historia.map((q, i) => (
            <figure key={q.src} className={`hq hq--${i + 1}`} style={{ ["--i" as string]: i }}>
              <img src={q.src} alt={q.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
