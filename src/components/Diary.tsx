import { useRef } from "react";
import { diario } from "../config";
import useScrollProgress from "../hooks/useScrollProgress";

// O caderno aberto folheia com a rolagem: cada folha da direita vira para a esquerda e
// mostra no verso a ilustração do capítulo da próxima entrada (como o diário do jogo).
const PARADA_ANTES = 0.12; // rolagem parada no começo (caderno aberto, 1ª entrada)
const PARADA_DEPOIS = 0.16; // rolagem parada no fim (última entrada)
const ERGUE = 26; // px que a folha "levanta" no meio da virada

export default function Diary() {
  const secao = useRef<HTMLElement>(null);
  const folhas = useRef<(HTMLDivElement | null)[]>([]);
  const { entradas, pagina } = diario;
  const viradas = entradas.length - 1; // uma folha a menos que entradas

  useScrollProgress(secao, (p) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const util = Math.min(Math.max((p - PARADA_ANTES) / (1 - PARADA_ANTES - PARADA_DEPOIS), 0), 1);
    const t = util * viradas;
    folhas.current.forEach((folha, i) => {
      if (!folha) return;
      const f = Math.min(Math.max(t - i, 0), 1);
      // suaviza o começo e o fim da virada
      const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      folha.style.transform = `translateZ(${Math.sin(e * Math.PI) * ERGUE}px) rotateY(${-180 * e}deg)`;
      folha.style.setProperty("--sombra", Math.sin(e * Math.PI).toFixed(3));
      // Antes de passar do meio a folha fica na pilha da direita (a 1ª por cima);
      // depois, na pilha da esquerda (a última virada por cima).
      folha.style.zIndex = String(e < 0.5 ? viradas - i + 10 : 20 + i);
    });
  });

  const papel = { backgroundImage: `url(${pagina})` };

  return (
    <section id="diario" ref={secao} className="diario dia" aria-labelledby="diario-titulo">
      <div className="diario__palco container">
        <div className="diario__texto-lado">
          <h2 id="diario-titulo">O diário de Neville.</h2>
          <p>
            Tudo o que ele aprende fica escrito. No jogo, as páginas viram de verdade: dá para
            puxar a folha com o dedo.
          </p>
        </div>
        <div className="caderno" role="img" aria-label="O diário de Neville sendo folheado.">
          <div className="caderno__livro">
            {/* Página esquerda: a ilustração do capítulo da 1ª entrada */}
            <img className="caderno__pag caderno__pag--esq" src={entradas[0].capitulo} alt="" loading="lazy" />
            {/* Página direita do fundo: a última entrada */}
            <div className="caderno__pag caderno__pag--dir" style={papel}>
              <Entrada {...entradas[viradas]} />
            </div>
            {entradas.slice(0, viradas).map((entrada, i) => (
              <div
                key={entrada.dia}
                ref={(el) => {
                  folhas.current[i] = el;
                }}
                className="folha"
                style={{ zIndex: viradas - i + 10 }}
              >
                <div className="folha__frente caderno__pag" style={papel}>
                  <Entrada {...entrada} />
                </div>
                <img className="folha__verso caderno__pag" src={entradas[i + 1].capitulo} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        {/* Para leitores de tela: as entradas em texto corrido */}
        <ol className="visually-hidden">
          {entradas.map((e) => (
            <li key={e.dia}>
              {e.dia}: {e.texto}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Entrada({ dia, texto }: { dia: string; texto: string }) {
  return (
    <p className="caderno__entrada" aria-hidden="true">
      <strong>{dia}.</strong> {texto}
    </p>
  );
}
