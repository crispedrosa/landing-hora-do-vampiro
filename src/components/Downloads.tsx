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
  return (
    <svg {...common}>
      <rect x="5" y="9" width="54" height="36" rx="5" />
      <path d="M32 45v9M21 56h22" />
    </svg>
  );
}

type Aparelho = Download["platform"] | "iphone" | null;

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
  const ordenados = [...items].sort((a, b) => Number(b.platform === aparelho) - Number(a.platform === aparelho));

  return (
    <div className="downloads">
      {aparelho === "iphone" && (
        <p className="downloads__aviso">
          Ainda não existe versão para iPhone ou iPad. Abra este site num computador com Windows ou
          num celular Android.
        </p>
      )}
      <ul className="downloads__list">
        {ordenados.map((item) => {
          const recomendado = item.platform === aparelho;
          return (
            <li key={item.platform} className={`download${recomendado ? " download--recomendado" : ""}`}>
              {recomendado && <p className="download__selo">Para este aparelho</p>}
              <PlatformIcon platform={item.platform} />
              <h3 className="download__title">{item.title}</h3>
              <p className="download__detail">
                {item.detail} · {item.tamanho}
              </p>
              {item.url ? (
                // Link direto para o arquivo: o navegador baixa sem sair da página.
                <a className="btn btn--primary" href={item.url} download={item.nome}>
                  Baixar
                </a>
              ) : (
                <span className="btn btn--primary btn--disabled" aria-disabled="true">
                  Em breve
                </span>
              )}
              <details className="download__ajuda">
                <summary>Como instalar</summary>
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
