import { useEffect, useState } from "react";
import { jogo } from "../config";

// O relógio do jogo andando com a rolagem: a página é o dia 1 de Neville.
// Começa às 06:00 na seção INICIO_DO_DIA e chega às 18:00 na seção da noite.
const INICIO_DO_DIA = "#sobre";
const NOITE = "#noite";
const AMANHECER = "#jogar";
const HORA_INICIO = 6;
const HORAS_DO_DIA = 12; // 06:00 → 18:00
const BLOCO_MIN = 15; // o tempo do jogo passa em blocos de 15 min
const AVISO_A_PARTIR = 17; // última hora: o relógio fica vermelho (perigo)

type Estado = { visivel: boolean; texto: string; rotulo: string; periodo: "dia" | "fim" | "noite" | "amanhecer" };

function topo(seletor: string) {
  const el = document.querySelector<HTMLElement>(seletor);
  return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
}

function calcular(): Estado {
  const meio = window.scrollY + window.innerHeight * 0.5;
  const inicio = topo(INICIO_DO_DIA);
  const noite = topo(NOITE);
  const amanhecer = topo(AMANHECER);
  // Some quando o rodapé aparece, para não cobrir os créditos.
  const rodape = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
  if (meio >= amanhecer)
    return { visivel: rodape > window.innerHeight - 20, texto: "06:00", rotulo: "Dia 2 · amanheceu", periodo: "amanhecer" };
  if (meio >= noite) return { visivel: true, texto: "18:00", rotulo: "Hora do Vampiro", periodo: "noite" };
  const p = Math.min(Math.max((meio - inicio) / Math.max(noite - inicio, 1), 0), 1);
  const minutos = Math.floor((p * HORAS_DO_DIA * 60) / BLOCO_MIN) * BLOCO_MIN;
  const h = HORA_INICIO + Math.floor(minutos / 60);
  const m = minutos % 60;
  return {
    visivel: window.scrollY > window.innerHeight * 0.5,
    texto: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    rotulo: h >= AVISO_A_PARTIR ? "Dia 1 · volte para casa!" : "Dia 1 · sol",
    periodo: h >= AVISO_A_PARTIR ? "fim" : "dia",
  };
}

export default function DayClock() {
  const [estado, setEstado] = useState<Estado>({ visivel: false, texto: "06:00", rotulo: "Dia 1 · sol", periodo: "dia" });

  useEffect(() => {
    let quadro = 0;
    const atualizar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => setEstado(calcular()));
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  return (
    <div
      className={`relogio relogio--${estado.periodo}${estado.visivel ? " is-visivel" : ""}`}
      role="timer"
      aria-label={`${estado.rotulo}, ${estado.texto}`}
    >
      <img className="relogio__cuco" src={jogo.cuco} alt="" width={56} height={40} />
      <span className="relogio__hora">{estado.texto}</span>
      <span className="relogio__rotulo">{estado.rotulo}</span>
    </div>
  );
}
