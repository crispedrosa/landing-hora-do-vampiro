import { useMemo } from "react";
import type { Download } from "../config";

/** Ícones em traço grosso e arredondado, com o mesmo contorno irregular da seção. */
function PlatformIcon({ platform }: { platform: Download["platform"] }) {
  const common = {
    className: "download__icon",
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (platform === "android") {
    return (
      <svg {...common}>
        <rect x="17" y="5" width="30" height="54" rx="7" />
        <path d="M28 12h8" />
        <circle cx="32" cy="50" r="1.5" fill="currentColor" />
      </svg>
    );
  }
  if (platform === "web") {
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="25" />
        <path d="M7 32h50M32 7c-9 8-9 42 0 50M32 7c9 8 9 42 0 50" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="5" y="9" width="54" height="36" rx="5" />
      <path d="M32 45v9M21 56h22" />
    </svg>
  );
}

type Aparelho = "desktop" | "android" | "iphone" | null;

/** No iPhone/iPad não há app: o recomendado é jogar no navegador. */
const RECOMENDADO_POR_APARELHO: Record<Exclude<Aparelho, null>, Download["platform"]> = {
  desktop: "desktop",
  android: "android",
  iphone: "web",
};

/** Que aparelho está abrindo o site: o download certo vem primeiro e ganha o selo. */
function detectarAparelho(): Aparelho {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "iphone";
  return "desktop";
}

export default function Downloads({ items }: { items: Download[] }) {
  const anyAvailable = items.some((item) => item.url);
  const aparelho = useMemo(detectarAparelho, []);
  const recomendado = aparelho ? RECOMENDADO_POR_APARELHO[aparelho] : null;
  const ordenados = [...items].sort(
    (a, b) => Number(b.platform === recomendado) - Number(a.platform === recomendado),
  );

  return (
    <div className="downloads">
      {aparelho === "iphone" && (
        <p className="downloads__aviso">
          Ainda não existe app para iPhone ou iPad, mas dá para jogar direto no navegador.
        </p>
      )}
      <ul className="downloads__list">
        {ordenados.map((item) => {
          const ehRecomendado = item.platform === recomendado;
          return (
            <li key={item.platform} className={`download${ehRecomendado ? " download--recomendado" : ""}`}>
              {ehRecomendado && <p className="download__selo">Para este aparelho</p>}
              <PlatformIcon platform={item.platform} />
              <h3 className="download__title">{item.title}</h3>
              <p className="download__detail">
                {item.detail} · {item.tamanho}
              </p>
              {item.url && item.nome === null ? (
                // Versão web: abre o jogo numa aba nova, sem baixar nada.
                <a className="btn btn--primary" href={item.url} target="_blank" rel="noopener">
                  Jogar agora
                </a>
              ) : item.url ? (
                // Link direto para o arquivo: o navegador baixa sem sair da página.
                <a className="btn btn--primary" href={item.url} download={item.nome ?? undefined}>
                  Baixar
                </a>
              ) : (
                <span className="btn btn--primary btn--disabled" aria-disabled="true">
                  Em breve
                </span>
              )}
              <details className="download__ajuda">
                <summary>{item.nome === null ? "Como jogar" : "Como instalar"}</summary>
                <ol>
                  {item.instalar.map((passo) => (
                    <li key={passo}>{passo}</li>
                  ))}
                </ol>
              </details>
            </li>
          );
        })}
      </ul>
      {!anyAvailable && (
        <p className="downloads__note">
          O jogo está em desenvolvimento. Os downloads serão liberados aqui assim que estiverem
          prontos.
        </p>
      )}
    </div>
  );
}
