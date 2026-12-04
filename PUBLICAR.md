# Como publicar a landing no GitHub Pages (com os downloads funcionando)

O site fica em **https://crispedrosa.github.io/landing-hora-do-vampiro/**.
Os jogos ficam numa **Release** do mesmo repositório. O GitHub não aceita arquivos com mais de 100 MB dentro do repositório (o .exe tem 185 MB e o .apk tem 102 MB), mas aceita até 2 GB por arquivo numa Release.
Se quiser outro nome de repositório, troque `GITHUB.repositorio` em `src/config.ts`.

## 1. Criar o repositório (GitHub Desktop)
1. File → Add local repository → escolha `Downloads/landing-hora-do-vampiro`. A pasta já é um repositório git, ainda sem commits.
2. Faça o primeiro commit (sugestão: `Landing page de A Hora do Vampiro com a cara do jogo`).
3. Clique em **Publish repository**:
   - Nome: `landing-hora-do-vampiro`.
   - **Desmarque "Keep this code private".** No plano grátis, o GitHub Pages só funciona com repositório público.

## 2. Ligar o GitHub Pages (uma vez)
No site do GitHub, abra o repositório e vá em **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Em seguida, a aba **Actions** mostra "Publicar no GitHub Pages" rodando. Leva uns 2 minutos.
Depois disso, cada commit enviado (push) na `main` publica o site de novo sozinho.

## 3. Subir os jogos (Release)
1. No repositório: **Releases → Draft a new release**.
2. Tag: `v1.0`. Título: `A Hora do Vampiro 1.0`.
3. Arraste os dois arquivos de `Downloads/A Hora do Vampiro - Rapida 1.0/Para a Release do GitHub/`:
   - `A-Hora-do-Vampiro-Windows.exe`
   - `A-Hora-do-Vampiro-Android.apk`

   **Os nomes precisam ser exatamente esses**: os botões da landing apontam para eles.
4. **Publish release**.

Os botões "Baixar" usam `.../releases/latest/download/NOME`, que sempre pega a Release mais nova.
Numa versão 1.1, basta criar outra Release com os arquivos de mesmo nome: o site não muda.

## Rodar no computador
```
npm install
npm run dev
```
