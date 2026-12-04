import { useState } from "react";
import Button from "./components/Button";
import Downloads from "./components/Downloads";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import ImageModal from "./components/ImageModal";
import Logo from "./components/Logo";
import Neville from "./components/Neville";
import SectionTitle from "./components/SectionTitle";
import DayClock from "./components/DayClock";
import Story from "./components/Story";
import Diary from "./components/Diary";
import { brand, jogo, links, media, type ViewableImage } from "./config";
import useReveal from "./hooks/useReveal";
import useJumpToDownloads from "./hooks/useJumpToDownloads";

// As três frentes do jogo, em layout editorial (número grande, título, texto e uma linha de dados).
const pillars = [
  {
    title: "Explore",
    text: "Vasculhe uma cidade abandonada em busca de comida, água, alho e livros.",
    sprite: jogo.lupa,
    meta: "1 hora por busca · 12 lugares · mochila com 4 espaços",
  },
  {
    title: "Prepare-se",
    text: "Fabrique colares de alho e estacas, pregue tábuas e proteja as três entradas da casa.",
    sprite: jogo.colar,
    meta: "30 min por ação · bancada · porta e duas janelas",
  },
  {
    title: "Sobreviva",
    text: "Cuide da saúde, da fome, da sede e da sanidade, e esteja em casa antes das 18:00.",
    sprite: media.sprites.cuckooClock,
    meta: "12 horas de sol · 4 barras · o relógio não volta",
  },
];

const stats = [
  { value: "5", label: "dias" },
  { value: "6", label: "finais possíveis" },
  { value: "~10", label: "minutos" },
];

const viewable = [media.gameplay, ...media.gallery].filter(
  (item): item is ViewableImage => item.src !== null,
);

export default function App() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openImage = (src: string) => setOpenIndex(viewable.findIndex((item) => item.src === src));
  useReveal();
  useJumpToDownloads();

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <svg className="visually-hidden" aria-hidden="true" focusable="false">
        <filter id="traco">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>
      <Header />
      <DayClock />

      <main id="conteudo">
        {/* 01 — Hero */}
        <section id="inicio" className="hero" aria-label="A Hora do Vampiro">
          <div className="hero__content">
            <Logo />
            <p className="hero__tagline">O sol é seu único aliado.</p>
            <Button href="#jogar">JOGAR AGORA</Button>
            <p className="hero__genres">Sobrevivência · Estratégia · Terror psicológico</p>
          </div>
          <div className="hero__landscape" aria-hidden="true">
            <img src={brand.landscape} alt="" />
          </div>
          <a href="#sobre" className="hero__cue">
            Desça antes que escureça
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        {/* 02 — Sobre */}
        <section id="sobre" className="section about" aria-labelledby="sobre-titulo">
          <div className="container about__grid">
            <div className="about__text" data-reveal>
              <h2 id="sobre-titulo">O último homem vivo.</h2>
              <p>
                Uma misteriosa praga transformou a cidade em vampiros. Sozinho, Robert Neville
                precisa buscar recursos, proteger sua casa e enfrentar as consequências do
                isolamento.
              </p>
              <p className="about__line">Durante o dia, sobreviva. Durante a noite, espere.</p>
            </div>
            <figure className="about__art" data-reveal>
              <Neville />
            </figure>
          </div>
        </section>

        {/* 02b — A história: o quadrinho da introdução se monta com a rolagem */}
        <Story />

        {/* 03 — Gameplay (de dia: papel branco e traço preto, como as telas do jogo) */}
        <section id="gameplay" className="section gameplay dia" aria-labelledby="gameplay-titulo">
          <div className="container">
            <SectionTitle
              id="gameplay-titulo"
              title="Cada minuto importa."
              lead="Sobreviver é saber o que fazer com o tempo que resta."
            />
            <figure className="gameplay__media" data-reveal>
              <button
                type="button"
                className="shot"
                onClick={() => openImage(media.gameplay.src)}
                aria-label={`Ampliar imagem: ${media.gameplay.caption}`}
              >
                <img src={media.gameplay.src} alt={media.gameplay.alt} loading="lazy" />
              </button>
              <figcaption>{media.gameplay.caption}</figcaption>
            </figure>
            <ol className="regras">
              {pillars.map((pillar, i) => (
                <li key={pillar.title} className="regra" data-reveal style={{ ["--ordem" as string]: i }}>
                  <span className="regra__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <img className="regra__sprite" src={pillar.sprite} alt="" loading="lazy" />
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                  <p className="regra__meta">{pillar.meta}</p>
                </li>
              ))}
            </ol>
            <p className="regras__citacao" data-reveal>
              “Tudo o que eu faço gasta tempo. Quando escurecer, eu tenho que estar em casa.”
            </p>
          </div>
        </section>

        {/* 03b — Diário de Neville, folheando com a rolagem */}
        <Diary />

        {/* 05 — Galeria */}
        <section id="galeria" className="section gallery-section" aria-labelledby="galeria-titulo">
          <div className="container">
            <SectionTitle id="galeria-titulo" title="Conheça esse mundo." />
            <Gallery items={media.gallery} onOpen={openImage} />
          </div>
        </section>

        {/* 04 — A Hora do Vampiro */}
        <section id="noite" className="night" aria-labelledby="noite-titulo">
          <div className="container night__inner" data-reveal>
            <p className="night__time">
              <time>18:00</time> · Hora do Vampiro
            </p>
            <h2 id="noite-titulo">ELES ESTÃO AQUI...</h2>
            <p className="night__lead">Você não pode vê-los. Apenas ouvi-los.</p>
            <p className="night__text">
              Quando a noite chega, sua sobrevivência depende das escolhas que você fez durante o
              dia.
            </p>
          </div>
        </section>

        {/* 06 — Chamada final (inspirada na tela de amanhecer do jogo) */}
        <section id="jogar" className="final" aria-labelledby="final-titulo">
          <div className="container final__inner" data-reveal>
            <img className="final__sun" src={media.sprites.sunrise} alt="" width={96} height={63} />
            <h2 id="final-titulo">Você verá o próximo amanhecer?</h2>
            <p className="tag tag--day rough">Partida rápida · 5 dias</p>
            <p className="tag tag--sun rough">Sol · anoitece às 18:00</p>
            <ul className="final__report">
              <li>O relógio está correndo.</li>
              <li>A cidade está vazia.</li>
              <li>E eles estão esperando.</li>
            </ul>
            <div className="final__bar rough">
              <p className="final__bar-label">Cada partida rápida:</p>
              <dl className="final__stats">
                {stats.map((stat) => (
                  <div key={stat.label} className="final__stat">
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Downloads items={links.downloads} />
          </div>
        </section>
      </main>

      <Footer />

      {openIndex !== null && openIndex >= 0 && (
        <ImageModal
          items={viewable}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onChange={setOpenIndex}
        />
      )}
    </>
  );
}
