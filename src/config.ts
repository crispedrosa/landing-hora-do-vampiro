// Configuração central da landing page.
// Troque aqui caminhos, links e textos: os componentes só leem daqui.

/** Caminho de um arquivo de /public que funciona tanto no `npm run dev` quanto no GitHub Pages. */
export const arquivo = (caminho: string) => `${import.meta.env.BASE_URL}${caminho}`;

// ---------- GitHub (site e downloads) ----------
// O site fica em https://USUARIO.github.io/REPOSITORIO/ e os jogos ficam na "Release" desse
// mesmo repositório (o GitHub não aceita arquivos acima de 100 MB dentro do repositório,
// mas aceita até 2 GB numa Release). O link ".../releases/latest/download/ARQUIVO" sempre
// baixa o arquivo da Release mais nova: publicar uma versão nova não exige mudar o site.
export const GITHUB = {
  usuario: "crispedrosa",
  repositorio: "landing-hora-do-vampiro",
};
export const VERSAO = "1.0";
const daRelease = (nome: string) =>
  `https://github.com/${GITHUB.usuario}/${GITHUB.repositorio}/releases/latest/download/${nome}`;

export type MediaEntry = {
  /** Caminho da imagem em /public. Use null para manter um espaço reservado. */
  src: string | null;
  alt: string;
  caption: string;
};

export type ViewableImage = MediaEntry & { src: string };

export const brand = {
  moon: arquivo("assets/brand/lua.svg"),
  landscape: arquivo("assets/brand/paisagem.svg"),
  logo: arquivo("assets/game-logo.png"),
};

/** Artes tiradas do próprio jogo (pasta assets do projeto Godot). */
export const jogo = {
  painel: arquivo("assets/jogo/fundo_painel.png"),
  cuco: arquivo("assets/jogo/cuco.png"),
  vampiro: arquivo("assets/jogo/retrato_vampiro.png"),
  lupa: arquivo("assets/jogo/lupa.png"),
  colar: arquivo("assets/jogo/colar.png"),
  estaca: arquivo("assets/jogo/estaca.png"),
};

/** O quadrinho da introdução do jogo, com as mesmas falas de Neville (scripts/introducao.gd). */
export const historia: { src: string; alt: string; fala: string }[] = [
  {
    src: arquivo("assets/historia/painel_1.webp"),
    alt: "Neville na poltrona, vendo na TV a notícia de uma bactéria espalhada pelo mapa do mundo.",
    fala: "Primeiro foi só... uma notícia na TV. Uma bactéria. Eu achei que ia passar... Não passou.",
  },
  {
    src: arquivo("assets/historia/painel_2.webp"),
    alt: "Neville diante dos túmulos da esposa e da filha.",
    fala: "Eu enterrei a Virgínia... e a Kathy. Todo mundo foi embora. Todo mundo... menos eu.",
  },
  {
    src: arquivo("assets/historia/painel_3.webp"),
    alt: "À noite, vampiros cercam a casa enquanto Neville escuta o toca-discos.",
    fala: "E aí eles voltaram. Toda noite. O Ben Cortman fica lá fora gritando meu nome... e eu só aumento o volume do disco... e espero amanhecer.",
  },
  {
    src: arquivo("assets/historia/painel_4.webp"),
    alt: "De dia, Neville sai pela cidade vazia em busca de suprimentos.",
    fala: "De dia eles dormem... então eu saio. Comida, água, alho... qualquer coisa que me deixe vivo mais um dia.",
  },
  {
    src: arquivo("assets/historia/painel_5.webp"),
    alt: "O sol se pondo atrás da cidade.",
    fala: "Mas o sol não espera ninguém. Se escurecer comigo lá fora... acabou.",
  },
];

/** Diário de Neville (textos de scripts/diario_dados.gd e páginas de assets/diario do jogo).
 *  Cada entrada aparece na página direita com a ilustração do capítulo dela à esquerda. */
export const diario = {
  pagina: arquivo("assets/diario/pagina_esquerda.webp"),
  entradas: [
    {
      dia: "Dia 1",
      capitulo: arquivo("assets/diario/cap_cidade.webp"),
      texto:
        "De dia a cidade é minha. Andar gasta tempo: o mapa mostra quanto leva. Vasculhar um lugar leva 1 hora. O que eu acho fica no chão, e o que fica no chão à noite pode sumir.",
    },
    {
      dia: "Dia 2",
      capitulo: arquivo("assets/diario/cap_casa.webp"),
      texto:
        "Preguei uma tábua na janela. Quando ele arranca, me abala. Mais tábuas e pregos na Madeireira. Tenho alho e fio: dá pra fazer um colar na bancada.",
    },
    {
      dia: "Dia 3",
      capitulo: arquivo("assets/diario/cap_caca.webp"),
      texto:
        "Matei um deles hoje. O corpo ficou lá, e o cheiro atrai o Cortman direto pra minha casa. Tenho que queimar no Poço de fogo antes de escurecer.",
    },
    {
      dia: "Dia 4",
      capitulo: arquivo("assets/diario/cap_noite.webp"),
      texto:
        "Não dá pra viver assim pra sempre. Me dou 5 dias. Até lá, ou eu acho a cura, ou conserto o jipe e vou embora desta cidade.",
    },
  ],
};

export const media = {
  /** Ilustração original de Robert Neville para a seção "Sobre" (corpo e olhos em camadas separadas). */
  neville: {
    body: arquivo("assets/neville/corpo.svg"),
    eyes: arquivo("assets/neville/olhos.svg"),
    alt: "Ilustração de Robert Neville, em traço preto sobre branco, olhando para o visitante.",
  },
  gameplay: {
    src: arquivo("assets/casa-de-neville.webp"),
    alt: "Captura de A Hora do Vampiro: interior da casa de Neville, com indicadores de saúde, fome, sede e sanidade, armário de suprimentos e o relógio cuco para encerrar o dia.",
    caption: "Interior da casa de Neville",
  } satisfies MediaEntry,
  gallery: [
    {
      src: arquivo("assets/mapa-da-cidade.webp"),
      alt: "Captura de A Hora do Vampiro: mapa da cidade abandonada, com os locais que podem ser explorados ao redor da casa de Neville.",
      caption: "Mapa da cidade",
    },
    {
      src: arquivo("assets/supermercado.webp"),
      alt: "Captura de A Hora do Vampiro: interior do supermercado, com alhos espalhados pelo chão e o painel de busca do local.",
      caption: "Supermercado",
    },
    {
      src: arquivo("assets/mochila-e-estoque.webp"),
      alt: "Captura de A Hora do Vampiro: tela de mochila e estoque, com latas, água, alho, tábuas, pregos e outros suprimentos.",
      caption: "Mochila e estoque",
    },
    {
      src: arquivo("assets/bancada.webp"),
      alt: "Captura de A Hora do Vampiro: bancada de fabricação, com receitas de colar e trança de alho e de estacas.",
      caption: "Bancada de fabricação",
    },
  ] satisfies MediaEntry[],
  /** Sprites originais exibidos nas colunas de Gameplay. */
  sprites: {
    backpack: arquivo("assets/sprites/mochila.png"),
    garlic: arquivo("assets/sprites/alho.png"),
    cuckooClock: arquivo("assets/sprites/relogio-cuco.png"),
    /** Recorte do sol da tela de amanhecer do jogo. */
    sunrise: arquivo("assets/sprites/sol-amanhecer.png"),
  },
};

export type Download = {
  platform: "desktop" | "android" | "web";
  title: string;
  detail: string;
  /** Nome do arquivo na Release (sem espaços). null = abre no navegador, sem baixar. */
  nome: string | null;
  tamanho: string;
  /** Link do arquivo. null = "Em breve". */
  url: string | null;
  /** Passo a passo curto de instalação. */
  instalar: string[];
};

export const links = {
  downloads: [
    {
      platform: "desktop",
      title: "Baixar para computador",
      detail: `Windows 10 ou 11 · versão ${VERSAO}`,
      nome: "A-Hora-do-Vampiro-Windows.exe",
      tamanho: "185 MB",
      url: daRelease("A-Hora-do-Vampiro-Windows.exe"),
      instalar: [
        "Abra o arquivo baixado. Não precisa instalar: o jogo abre direto.",
        "Se o Windows mostrar \"O Windows protegeu o computador\", clique em \"Mais informações\" e depois em \"Executar assim mesmo\". O aviso aparece porque o jogo é independente e não tem assinatura digital paga.",
        "Se aparecer \"O controle inteligente de aplicativos bloqueou um aplicativo\", o Windows não deixa abrir jogos sem assinatura digital neste computador. Use a opção \"Jogar no navegador\": funciona no mesmo computador, sem instalar.",
      ],
    },
    {
      platform: "android",
      title: "Baixar para Android",
      detail: `Arquivo APK · versão ${VERSAO}`,
      nome: "A-Hora-do-Vampiro-Android.apk",
      tamanho: "102 MB",
      url: daRelease("A-Hora-do-Vampiro-Android.apk"),
      instalar: [
        "Baixe pelo celular e toque no arquivo quando o download terminar.",
        "Na primeira vez, o Android pede para permitir a instalação \"desta fonte\" (o navegador). Permita e volte para instalar.",
        "Se o Play Protect avisar sobre app desconhecido, toque em \"Instalar mesmo assim\".",
      ],
    },
    {
      // Versão web do jogo (exportada do Godot para public/jogar/): abre direto, sem instalar.
      platform: "web",
      title: "Jogar no navegador",
      detail: "Sem instalar · computador ou celular",
      nome: null,
      tamanho: "carrega 125 MB",
      url: arquivo("jogar/index.html"),
      instalar: [
        "Clique em \"Jogar agora\": o jogo abre numa aba nova.",
        "Na primeira vez ele carrega uns 125 MB. Use Wi-Fi no celular.",
        "Funciona melhor no Chrome, Edge ou Firefox atualizados. No iPhone, use o Safari atualizado.",
        "O progresso fica salvo neste navegador.",
      ],
    },
  ] as Download[],
  contact: null as { label: string; href: string } | null,
  social: [] as { label: string; href: string }[],
};

/** Créditos da equipe: nome e o que a pessoa fez/é. */
export const credits: { name: string; role: string }[] = [
  {
    name: "Cristiana do Nascimento Pedrosa",
    role: "UX Designer e Game Designer · Licencianda em Computação",
  },
];
