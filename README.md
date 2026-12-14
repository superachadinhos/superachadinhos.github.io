# Site Super Achadinhos — pronto para publicar no GitHub Pages

## Status (2026-12-10)
- O site está COMPLETO e testado localmente (todas as páginas retornam HTTP 200).
- Nome do site: **Super Achadinhos** (antes "Achadinhos da Shopee").
- O site já foi publicado em https://bryancarol.github.io/ (commit
  7ea2fab0d329eeb9973f44f188f31eb4ffbd4ef6). A conta do GitHub foi renomeada
  para **superachadinhos**, mas o repositório ainda se chama
  `bryancarol.github.io` — falta renomear o repositório para
  `superachadinhos.github.io` em
  https://github.com/superachadinhos/bryancarol.github.io/settings para o
  endereço novo funcionar. Depois de renomeado, é só enviar os arquivos
  atualizados desta pasta para a branch `main` com `push_files`.

## O que o site tem agora
- Página inicial com seção **Ofertas em destaque** (6 produtos com foto, preço
  e botão "Ver oferta") e lista das 10 postagens.
- **1 cartão de produto em cada postagem** (foto real do anúncio, nome, preço
  verificado, desconto quando verificado no lote e botão "Ver oferta" com o
  link de afiliado de Douglas — Shopee ou Mercado Livre).
- **Aviso de afiliado** visível no rodapé de todas as páginas, em cada cartão
  de produto e em parágrafo próprio na página Sobre.
- Fotos reais dos anúncios, otimizadas e hospedadas localmente em `images/`
  (nada de hotlink, nada de imagem gerada).
- CSS profissional e responsivo (grade de ofertas, cartões de produto, botões
  em destaque, layout adaptado para celular).

## Conteúdo do site
- `index.html` — página inicial com ofertas em destaque e lista das 10 postagens
- `sobre.html` — sobre o site, a página do Facebook e o aviso de afiliado
- `style.css` — CSS completo do site
- `posts/` — 10 postagens originais em PT-BR, 191 a 243 palavras cada
- `images/` — 10 fotos reais dos produtos (ver `NOTAS-PRODUTOS.md`)
- `NOTAS-PRODUTOS.md` — produto por post: nome, preço, link, foto e fonte do lote

## Como publicar depois do desbloqueio
Repositório de destino (após renomear): `superachadinhos.github.io`.
Enviar todos os arquivos desta pasta para a branch `main` com `push_files`
(owner `superachadinhos`, repo `superachadinhos.github.io`).
Depois, confirmar com:
`curl -s -o /dev/null -w "%{http_code}" https://superachadinhos.github.io/`
(esperado: 200) e conferir que o título e uma postagem aparecem na página.

## Regras de conteúdo aplicadas
- Sem preços, descontos, avaliações ou depoimentos inventados — tudo vem dos
  arquivos de lote em `workspace/fluxo-afiliado-facebook/` (ver
  `NOTAS-PRODUTOS.md`).
- Todas as páginas linkam para a página do Facebook
  https://www.facebook.com/profile.php?id=61597532155500.
- Textos escritos originalmente para este site, sem cópia de nenhuma fonte.

## Regra de vídeos (2026-12-13)
- Vídeos do site SEM mensagem/etiqueta de "conteúdo gerado por IA": nunca usar
  embed/iframe do TikTok (o player do TikTok exibe essa etiqueta). Sempre
  player local hospedado no próprio site: card `video-facade local-video` com
  `data-video-file` apontando para partes `.partNN.txt` em base64 em `videos/`
  (mesmo padrão dos cards BTS/v2), vídeo 9:16 sem deformar, mantendo pôster,
  preço, link da oferta e botão "Ver oferta". Sem link "abrir no TikTok" nos
  cards de vídeo.

## Regra do selo de vendidos (2026-12-14)
- Todo anúncio do site (cards da inicial e das postagens) mostra o selo verde
  de quantidade vendida, igual ao do Kit 3 Quadros Flamengo, com o número real
  exibido na página do anúncio da loja (Shopee/Mercado Livre), conferido na
  data da atualização. Nunca inventar nem estimar.
- Anúncio que exibe "0 vendidos" fica sem selo até ter vendas (em 14/12/2026:
  Quadro Trio Leão e Mini Umidificador Astronauta).
- Selo: `<span class="discount sold-badge" style="background:#eef7ee;color:#1a7f37">X vendidos</span>`
  dentro do parágrafo de preço do card.
