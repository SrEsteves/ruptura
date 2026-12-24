# Ruptura

Página do Ruptura, um MOBA 5x5 para PC com heróis de quadrinho: https://sresteves.github.io/ruptura/

O jogo é um projeto pessoal, sem fins comerciais, feito para aprender. Aqui fica só a página. O jogo não está neste repositório.

## O que tem aqui

- `index.html`: a página e todos os textos
- `css/estilo.css`: a aparência
- `js/site.js`: as abas dos heróis e o menu do celular. A página se lê inteira sem ele.
- `img/`: as imagens

Não tem build, biblioteca nem pedido para outro site. Para ver no computador, abra o `index.html`.

## Pôr um herói novo

1. No `index.html`, copie um `<section class="ficha">` inteiro, cole na posição em que a aba deve aparecer e troque o `id`, o `data-nome`, as três cores e os textos. Só uma ficha leva `ativa` na classe: é a que abre primeiro.
2. Em `img/herois/`, ponha as imagens com o nome do `id`:
   - `id.webp`: o herói de corpo inteiro, com fundo transparente
   - `id-nome.webp`: o letreiro
   - `id-rosto.webp`: o rosto da aba, 350x227, com fundo transparente
   - `id-p.webp`, `id-q.webp`, `id-w.webp`, `id-e.webp`, `id-r.webp` e `id-f.webp`: os ícones, 128x128
3. A aba aparece sozinha. Falta só acertar a frase que diz quantos heróis estão na página.

Desenho muito largo fica pequeno na tela média. Para ele crescer ali, ponha `--arte-cresce` no `style` da ficha, como no Estrondo.
