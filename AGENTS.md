# Landing page de A Hora do Vampiro

React 19 + Vite 8 + Tailwind CSS 4. Começou no Figma Make; os plugins do Figma saíram do
`vite.config.ts` para o site rodar e publicar fora dele (GitHub Pages).

- `src/config.ts`: todos os textos, imagens, links e o repositório dos downloads (`GITHUB`).
- `src/App.tsx`: as seções, na ordem do dia de Neville (06:00 → 18:00 → amanhecer).
- `src/index.css`: estilos. Regra do jogo: amarelo = interação (hover), vermelho = perigo.
- `public/`: artes, fontes e sons tirados do projeto Godot.
- `.github/workflows/deploy.yml`: publica no GitHub Pages a cada push na `main`.

Rodar: `npm install` e `npm run dev`. Gerar o site: `npm run build` (sai em `dist/`).
