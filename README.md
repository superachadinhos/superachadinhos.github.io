# Site Achadinhos — pronto para publicar no GitHub Pages

## Status (2026-12-10)
- O site está COMPLETO e testado localmente (todas as páginas retornam HTTP 200).
- NÃO foi publicado ainda: a criação do repositório `bryancarol.github.io` (e do
  alternativo `achadinhos`) falhou com `403 Resource not accessible by integration`.
  Causa: o aplicativo Muse do GitHub ainda não foi instalado na conta `bryancarol`
  (pendência registrada desde 2026-12-07). Sem a instalação, a integração não tem
  permissão para criar repositórios nem enviar arquivos.

## O que falta (passo do Douglas, dono da conta)
1. Instalar o app Muse no GitHub: https://github.com/apps/meta-muse-ai/installations/new
   - Escolher "All repositories" (mais simples) ou, se preferir selecionar,
     criar antes o repositório público `bryancarol.github.io` em github.com e
     selecioná-lo na instalação.
2. Avisar a Coringa quando terminar. Aí basta enviar estes arquivos.

## Como publicar depois do desbloqueio
Repositório de destino: `bryancarol.github.io` (site de usuário — o Pages publica
automaticamente a partir da branch padrão; URL final: https://bryancarol.github.io/).
Enviar todos os arquivos desta pasta para a branch `main` com `push_files`
(owner `bryancarol`, repo `bryancarol.github.io`, message "Site Achadinhos").
Depois, confirmar com: `curl -s -o /dev/null -w "%{http_code}" https://bryancarol.github.io/`
(esperado: 200) e conferir que o título e uma postagem aparecem na página.

## Conteúdo do site (13 arquivos)
- `index.html` — página inicial com apresentação e lista das 10 postagens
- `sobre.html` — sobre o site e a página do Facebook
- `style.css` — CSS simples, legível no celular
- `posts/` — 10 postagens originais em PT-BR, 191 a 243 palavras cada:
  1. como-aproveitar-ofertas.html
  2. itens-de-cozinha.html
  3. como-escolher-um-mop.html
  4. organizacao-da-penteadeira.html
  5. decoracao-barata.html
  6. kit-de-limpeza.html
  7. achadinhos-de-beleza.html
  8. economia-na-limpeza.html
  9. utensilios-dia-a-dia.html
  10. guia-compras-de-natal.html

## Regras de conteúdo aplicadas
- Sem preços, descontos, avaliações ou depoimentos inventados.
- Sem produtos específicos da Amazon com preço.
- Sem nenhum link de afiliado.
- Todas as páginas linkam para a página do Facebook
  https://www.facebook.com/profile.php?id=61597532155500 e convidam o leitor
  a acompanhar as ofertas do dia por lá.
- Textos escritos originalmente para este site, sem cópia de nenhuma fonte.
