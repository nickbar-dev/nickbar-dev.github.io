# Site oficial do NickBar

O NickBar é um reprodutor de música para Android e Windows com biblioteca offline, letras sincronizadas e visualizadores de áudio. Este repositório contém os arquivos do site oficial, onde você pode conhecer o app e conferir o ranking de músicas mais escutadas pela comunidade.

## Links

- [Site oficial](https://nickbar-dev.github.io/)
- [Ranking da comunidade](https://nickbar-dev.github.io/ranking.html)
- [Downloads para Android e Windows](https://nickbar-dev.github.io/#downloads)
- [Releases do Android](https://github.com/nickbar-dev/NickBar/releases/latest)
- [Releases do Windows](https://github.com/nickbar-dev/NickBar/releases?q=desktop-v)
- [Código-fonte do aplicativo](https://github.com/nickbar-dev/NickBar)
- [Comunidade no Discord](https://discord.gg/uarXEFwGvX)

## Sobre o site

O site usa HTML, CSS e JavaScript e é publicado pelo GitHub Pages a partir da raiz da branch `main`. A página inicial é o `index.html`, e as imagens e outros recursos ficam em `images/` e `assets/`.

## Atualização dos downloads

A página inicial mantém links diretos e versões identificadas de cada plataforma. Ao publicar uma release, atualize apenas seu card no `index.html`. Mantenha a etiqueta Latest no Android enquanto os mecanismos de atualização não estiverem separados. O CSS da home está em `assets/site-home.css`. A galeria usa `assets/site-motion.js` e suporta múltiplas seções independentes. Para acrescentar imagens Desktop, use capturas reais em `images/` e uma seção `.showcase[data-platform="windows"]` com um identificador exclusivo no diálogo de ampliação.
