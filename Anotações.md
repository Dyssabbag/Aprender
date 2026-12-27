## HTML: esqueleto da página

- Tag: `<nome>conteúdo</nome>`. A primeira abre, a com `/` fecha. Algumas não fecham (ex.: `<meta>`).
- Atributo: informação extra dentro da tag de abertura, `nome="valor"` (ex.: `lang="pt-BR"`).
- Esqueleto de toda página:
  - `<!DOCTYPE html>`: avisa que é HTML moderno.
  - `<html lang="pt-BR">`: envolve tudo; `lang` diz o idioma.
  - `<head>`: informações sobre a página (não aparecem nela).
    - `<meta charset="UTF-8">`: faz os acentos funcionarem.
    - `<title>`: texto da aba do navegador.
  - `<body>`: tudo o que aparece na tela.
- `<h1>`: título principal (só um por página).
- `<p>`: parágrafo.
- Indentação (os espaços) é só para eu ler melhor: tag dentro de tag vai mais para a direita.

## HTML: links e subtítulos

- `<h2>`: subtítulo (abaixo do `<h1>`). Existem até `<h6>`, cada um menos importante.
- Link: `<a href="destino">texto clicável</a>`. O `href` diz para onde vai; o texto entre as tags é o que aparece.
- Tipos de destino no `href`:
  - Site: `https://www.instagram.com/usuario`
  - Email: `mailto:contato@exemplo.com` (abre o programa de email)
  - WhatsApp: `https://wa.me/5511900000000` (55 = Brasil, 11 = DDD, depois o número, só dígitos)
- Uma tag pode ficar dentro do texto de outra: `<p>Email: <a href="...">...</a></p>`.

## HTML: abrir link em outra aba

- `target="_blank"` no `<a>`: o link abre numa aba nova e o meu site continua aberto.
  - Ex.: `<a href="https://www.instagram.com/usuario" target="_blank">Instagram</a>`
- Sem `target`: abre na mesma aba (padrão).
- Usar em links para fora do site (Instagram, TikTok, YouTube). Não precisa em `mailto:` e `wa.me`.

## HTML: listas

- `<ul>`: lista sem ordem (com bolinhas).
- `<ol>`: lista numerada (1, 2, 3...), quando a ordem importa.
- `<li>`: cada item, sempre dentro de `<ul>` ou `<ol>`.
- Dentro de um `<li>` pode ter texto e outras tags, como `<a>`.

```html
<ul>
  <li>Primeiro item</li>
  <li>Segundo item</li>
</ul>
```

## HTML: tabelas

- `<table>`: a tabela inteira.
- `<tr>`: uma linha (*table row*).
- `<th>`: célula de cabeçalho (*table header*), fica em negrito e centralizada. Vai na primeira linha.
- `<td>`: célula comum (*table data*).
- A tabela é montada linha por linha: cada `<tr>` tem uma célula para cada coluna, na mesma ordem do cabeçalho.
- Sem CSS a tabela não tem bordas.

```html
<table>
  <tr>
    <th>Data</th>
    <th>Cidade</th>
  </tr>
  <tr>
    <td>16/01/2027</td>
    <td>São Paulo</td>
  </tr>
</table>
```

## HTML: menu e links para uma parte da página

- `id="nome"`: dá um nome único a uma tag. Não pode repetir na mesma página.
  - Ex.: `<h2 id="shows">Próximos shows</h2>`
- Link para uma parte da mesma página: `<a href="#nome">`. O `#` quer dizer "procure o `id` com esse nome aqui na página".
  - Ex.: `<a href="#shows">Shows</a>` pula até o `<h2 id="shows">`.
- `<nav>`: a caixa que guarda o menu de navegação do site. Não muda a aparência, só diz o que aquele pedaço é.
- Menu = `<nav>` com uma lista `<ul>` de links dentro.

```html
<nav>
  <ul>
    <li><a href="#inicio">Início</a></li>
    <li><a href="#shows">Shows</a></li>
  </ul>
</nav>
```

## HTML: imagens

- `<img src="caminho" alt="descrição">`: mostra uma imagem. Não tem tag de fechar.
- `src` (*source*): onde está o arquivo da imagem.
- `alt` (texto alternativo): descreve a imagem. Aparece se a imagem não carregar e é lido em voz alta pelo leitor de tela de pessoas cegas. Sempre colocar.
- Caminho relativo: parte da pasta onde o `.html` está.
  - `imagens/banda.svg` = "entre na pasta `imagens` e pegue `banda.svg`".
  - O nome tem que ser igual ao do arquivo, com a extensão (`.jpg`, `.png`, `.svg`).
- Também dá para usar um endereço da internet no `src` (`https://...`), mas aí a imagem depende daquele site continuar no ar.
- Organização: guardar as imagens numa pasta `imagens/` ao lado do `index.html`.

## HTML: meta e tags semânticas

- `<meta>`: fica no `<head>`. É um recado sobre a página para o navegador ou o Google; não aparece na tela.
  - `<meta charset="UTF-8">`: diz qual tabela de letras usar (a UTF-8 tem os acentos). Sem ela, "São" pode virar "SÃ£o".
- Tag semântica: diz O QUE o conteúdo é, não COMO ele aparece. Não muda nada na tela, mas ajuda leitores de tela, o Google e o CSS.
- Blocos da página:
  - `<header>`: o topo da página (logo, menu).
  - `<nav>`: o menu de navegação.
  - `<main>`: o conteúdo principal. Só um por página.
  - `<section>`: um bloco do conteúdo, com um assunto só. Normalmente começa com um título (`<h2>`).
  - `<footer>`: o rodapé (direitos autorais, contatos rápidos).
- O `id` pode ir no bloco inteiro: `<section id="shows">`. Assim o link `#shows` leva para a seção toda.

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <section id="shows">
      <h2>Próximos shows</h2>
      ...
    </section>
  </main>
  <footer>...</footer>
</body>
```

## CSS: o que é e como ligar

- HTML diz O QUE é cada coisa; CSS diz COMO aparece (cor, tamanho, fonte, espaço).
- O CSS fica num arquivo separado (`estilo.css`), ligado no `<head>` do HTML:
  - `<link rel="stylesheet" href="estilo.css">`
  - `rel="stylesheet"`: diz que o arquivo é uma folha de estilo. `href`: caminho do arquivo (igual ao `src` da imagem).
- Regra CSS:

```css
seletor {
  propriedade: valor;
  outra-propriedade: valor;
}
```

- Seletor: QUEM vai receber o estilo. Nome de uma tag (`body`, `h1`, `p`) pega todas as tags daquele tipo.
- Cada linha `propriedade: valor;` termina com `;`. As chaves `{ }` juntam as linhas da regra (como em C).
- Primeiras propriedades:
  - `color`: cor do texto.
  - `background-color`: cor do fundo.
  - `font-family`: fonte. Lista de opções separadas por vírgula; usa a primeira que o computador tiver. `sans-serif` = qualquer fonte sem "pezinho" (último recurso).
- Cor em hexadecimal: `#RRGGBB`, quanto de vermelho, verde e azul (00 = nada, ff = máximo). `#000000` = preto, `#ffffff` = branco.
- Herança: o que coloco no `body` (cor, fonte) passa para tudo que está dentro dele, a não ser que outra regra mude.

## CSS: cores com nome

- Além do hexadecimal, dá para usar nomes em inglês: `color: darkblue;`, `blueviolet`, `white`... (uns 140 nomes). Hexadecimal tem milhões de cores; nome é mais rápido.

## CSS: espaçamento (modelo de caixa)

- Para o CSS, toda tag é uma caixa. De dentro para fora:
  - conteúdo (o texto, a imagem)
  - `padding`: espaço DENTRO da caixa, entre o conteúdo e a borda. Pega a cor de fundo da caixa.
  - borda
  - `margin`: espaço FORA da caixa, que a afasta das outras. É sempre transparente.
- Unidade `px` (pixel): `padding: 16px;`
- Um lado só: `margin-top`, `margin-right`, `margin-bottom`, `margin-left` (e o mesmo para `padding-...`).
- `padding: 16px;` = 16px nos quatro lados.
- O navegador já coloca margens sozinho em várias tags (`body`, `h1`, `p`, `ul`...). Dá para ver e mudar com `margin: 0;`.
- F12 → Elementos → clicar numa tag: o desenho da caixa mostra o conteúdo (azul), o padding (verde) e a margin (laranja).

## CSS: a última regra vence

- Se duas linhas mudam a mesma coisa, vale a que vem DEPOIS.
  - `padding: 16px; padding-top: 8px;` → em cima fica 8px, nos outros lados 16px.

## CSS: seletores

- Seletor de tag: `p { }` → todos os `<p>`.
- Seletor de descendente: `footer a { }` → só os `<a>` que estão DENTRO de um `<footer>`. O espaço entre os dois nomes quer dizer "dentro de".
- Classe: um nome que eu dou para escolher tags específicas.
  - No HTML: `<p class="lancamento">` (atributo `class`).
  - No CSS: `.lancamento { }` (com ponto na frente).
  - Diferente do `id`, a mesma classe pode ser usada em várias tags.
  - Uma tag pode ter várias classes, separadas por espaço: `class="lancamento grande"`.
- `id` x `class`:
  - `id` → nome ÚNICO, só pode aparecer UMA vez na página. Usado para link (`href="#shows"`) e para o JavaScript achar UMA tag específica (ex.: `id="botao-loja"`).
  - `class` → pode repetir em quantas tags quiser. Usado para dar o MESMO visual a várias coisas (ex.: todo produto da loja tem `class="produto"`, e um só estilo vale para todos).
- O que é de uma aba tem que ficar DENTRO da caixa dela (ex.: produtos dentro de `<div id="aba-loja">`). Se ficar fora, aparece em todas as abas.
- Links não herdam a cor do pai: o navegador já dá cor própria a eles. Para mudar, precisa de uma regra que pegue o `a`.

## CSS: id como seletor

- `#nome { }` pega a tag com `id="nome"`. Tudo dentro dela herda o estilo.
- Junto com descendente: `#shows a { }` = só os links dentro da seção shows.

## CSS: texto

- `font-size: 56px;` → tamanho da letra.
- `font-weight: bold;` → negrito (`normal` tira o negrito).
- `text-align: center;` → alinha o texto: `left`, `center`, `right`. Alinha o que está DENTRO da caixa.
- `text-decoration: none;` → tira o sublinhado (dos links, por exemplo). `underline` coloca.
- `list-style: none;` → tira as bolinhas ou os números de uma lista. Vai no `ul`/`ol`, não no `li`.
- Posso escrever duas regras para a mesma tag (ex.: dois `h1 { }`): o navegador junta as duas. Se mudarem a mesma propriedade, vale a que vem depois. Melhor manter tudo de uma tag numa regra só.

## CSS: bordas e cantos

- `border: 1px solid #cccccc;` → borda em volta da caixa. Três valores, nesta ordem: largura, estilo, cor.
  - Estilos: `solid` (linha), `dashed` (tracejado), `dotted` (pontilhado).
  - Um lado só: `border-bottom`, `border-top`, `border-left`, `border-right`.
- `border-radius: 8px;` → arredonda os cantos. Quanto maior, mais redondo.
- `border-collapse: collapse;` (no `table`) → as bordas de células vizinhas viram uma linha só, em vez de duas linhas com espaço no meio.
- Vários seletores na mesma regra, separados por vírgula: `th, td { }` = vale para os `th` E para os `td`.
  - Cuidado: vírgula ≠ espaço. `footer a` = links dentro do footer; `footer, a` = o footer E todos os links.
- Dois valores no padding/margin: `padding: 8px 16px;` → 8px em cima e embaixo, 16px nos lados.

## CSS: layout

- Por padrão, quase toda caixa (`p`, `h1`, `section`, `li`...) ocupa a linha inteira, e a próxima vai para baixo.
- `display: flex;` → coloca os FILHOS diretos da caixa lado a lado, numa linha. Vai na caixa de fora (no `ul`), não nos itens (`li`).
  - `gap: 24px;` → espaço entre os filhos.
  - `justify-content:` → onde os filhos ficam na linha: `flex-start` (esquerda, padrão), `center`, `flex-end` (direita), `space-between` (espalhados, com o espaço sobrando no meio).
- Centralizar um bloco na página:
  - `max-width: 800px;` → a caixa cresce até 800px, nunca mais. Em telas menores, encolhe junto.
  - `margin: 0 auto;` → 0 em cima e embaixo, `auto` nos lados: o navegador divide o espaço que sobra igualmente entre esquerda e direita.
- `text-align: center` centraliza o TEXTO dentro da caixa; `margin: 0 auto` centraliza a CAIXA dentro da página.
- O `ul` já vem com `padding-left` (é o espaço das bolinhas). Sem bolinhas, tirar com `padding: 0`.

## CSS: quando duas regras brigam

- Se duas regras diferentes pegam a mesma tag e mudam a mesma propriedade, vence a mais ESPECÍFICA:
  - `#id` > `.classe` > `tag`.
  - Mais partes também contam: `nav a` (2 tags) vale mais que `a` (1 tag).
- Empate (ex.: `header a` e `nav a`, os dois com 2 tags): vence a regra que aparece MAIS EMBAIXO no arquivo.
- Para descobrir quem venceu: F12 → clicar na tag → aba Estilos. As regras perdedoras aparecem riscadas.
- Ctrl +/- é zoom: aumenta tudo junto, inclusive os px. Para testar larguras de tela, mudar o tamanho da JANELA (ou F12 → ícone de celular).

## CSS: site no celular

- `<meta name="viewport" content="width=device-width, initial-scale=1">` no `<head>`: sem ela, o celular finge ter tela de computador (~980px) e mostra o site minúsculo. Com ela, usa a largura real da tela. Colocar em TODA página.
- `img { max-width: 100%; }` → a imagem nunca fica mais larga que a caixa onde está (não "vaza" da tela).
- Media query: regras que só valem em certas telas.

```css
@media (max-width: 600px) {
  h1 {
    font-size: 36px;
  }
}
```

  - `(max-width: 600px)` = "só se a tela tiver ATÉ 600px de largura".
  - As regras de dentro vêm depois das normais, então vencem o empate ("a última vence").
  - Colocar as media queries no FIM do arquivo.
- `flex-direction: column;` → os filhos do flex ficam um embaixo do outro (o padrão é `row`, lado a lado).
- Testar: F12 → ícone de celular (Ctrl+Shift+M) → escolher um aparelho.

## CSS: conteúdo que vaza

- Se algo fica mais largo que a tela (ex.: uma tabela grande no celular), a página inteira ganha rolagem para o lado e "sobra" uma faixa à direita. `header`/`footer` ficam com a largura da tela e parecem cortados.
- `overflow-x: auto;` na caixa de fora → se o conteúdo não couber na largura, só ESSA caixa ganha barra de rolagem; o resto da página fica no lugar.
  - `overflow-x` = horizontal; `overflow-y` = vertical; `auto` = barra só quando precisar.
- Flex em coluna: `justify-content` passa a controlar o vertical; para centralizar na horizontal, usar `align-items: center;`.

## CSS: cartões com foto

- Cartão = um `<li>` com a foto, o nome e os links dentro, cada um na sua tag (`<img>`, `<p>`, `<p>`), todos com a mesma classe (`class="cartao"`).
- `width: 140px;` / `height: 120px;` → largura e altura fixas da caixa.
- `object-fit: cover;` → a foto preenche a caixa toda sem ficar esticada; o que sobra é cortado (como "cortar para caber").
- `border-radius: 50%;` → numa caixa quadrada, deixa a imagem redonda.
- `flex-wrap: wrap;` → no flex, se os filhos não couberem numa linha, os que sobram descem para a linha de baixo (em vez de espremer todo mundo).
- `margin: 4px 0;` → 4px em cima e embaixo, 0 nos lados (tira a margem grande que o `<p>` tem por padrão).
- `alt` bom diz QUEM é e O QUE faz: `alt="Atlas, vocalista da O'Lady"`.

## HTML: preparando as abas (Início e Loja)

- `<button>Texto</button>` → um botão. Sozinho não faz nada ao clicar: quem dá a ação é o JavaScript.
- `<div>` → uma caixa "genérica", sem significado nenhum. Serve para agrupar várias tags e tratá-las como um bloco só (esconder, mostrar, estilizar).
  - Diferente de `<section>`, que diz "isto é uma parte do conteúdo".
- Abas = uma caixa para cada aba (`<div id="aba-inicio">`, `<div id="aba-loja">`), cada uma com um `id` para o JavaScript achar.
## JavaScript: primeiros passos

- Ligar o JS ao site, dentro do `<head>`: `<script src="script.js" defer></script>` (precisa fechar com `</script>`).
  - `defer` → só roda o JS DEPOIS de o navegador ler o HTML inteiro. Sem ele, o JS não acha as tags que vêm depois.
- `console.log("texto");` → escreve no Console (F12 → aba Console). É o `print` do Python / `printf` do C. Serve para testar.
- O JS roda de cima para baixo, linha por linha.
- `;` termina o comando (como no C). Sempre usar.
- Tipos: `"Olá"` é texto (string); `2026` é número (`number`). No JS não há `int`/`float` separados: todo número é `number`.

## JavaScript: abas Início e Loja

- `const nome = valor;` → cria uma variável (um nome que guarda um valor). Não precisa dizer o tipo. `const` = esse nome não troca de valor depois.
- Nomes de variável em camelCase (sem hífen): `botao-loja` no HTML vira `botaoLoja` no JS.
- `document` → a página inteira, montada a partir do HTML.
- `document.getElementById("botao-loja")` → pega a tag com esse `id`. Id entre aspas e SEM `#` (o nome da função já diz que é id).
  - Se o id não existe (ou o arquivo não foi salvo!), devolve `null` = "nada, não achei".
- O `.` acessa algo que pertence a outra coisa (como `struct` no C): `document.getElementById`, `botaoLoja.classList`.
- Evento = algo que acontece na página (`"click"`, `"mouseover"` = mouse passou por cima...).

```js
botaoLoja.addEventListener("click", function () {
  abaInicio.classList.add("escondida");
  abaLoja.classList.remove("escondida");
});
```

  - `addEventListener("click", function () { ... })` → "quando clicarem, rode este bloco". Roda a cada clique.
  - `function () { ... }` → função sem nome, guardada para rodar depois.
  - `});` → `}` fecha a função, `)` fecha o `addEventListener(`, `;` termina.
- `classList.add("escondida")` põe a classe; `classList.remove("escondida")` tira. Nome da classe SEM ponto. Se já tem (ou já não tem), nada muda e não dá erro.
- Erro: `Cannot read properties of null` → tentei usar algo que o `getElementById` não achou. Quando dá erro, a função PARA naquela linha (o resto não roda).

## JavaScript: carrinho da loja

- `// texto` → comentário (igual ao C). O navegador ignora.
- `elemento.textContent` → o texto entre a abertura e o fechamento da tag. `elemento.textContent = "Adicionado ✓";` troca esse texto.
- `elemento.disabled = true;` → desativa o botão (fica cinza e não aceita clique).
- `const` x `let`:
  - `const` → não pode receber outro valor depois (tentar dá erro `Assignment to constant variable`).
  - `let` → pode mudar. Usar para contadores: `let itensNoCarrinho = 0;`
- `itensNoCarrinho = itensNoCarrinho + 1;` → calcula a direita e guarda na esquerda (igual ao C).
- Variável que precisa "lembrar" entre cliques fica FORA da função. Se ficasse dentro, voltaria a 0 a cada clique.
- `<span>` → caixa genérica DENTRO de uma linha de texto (a `<div>` é um bloco). Serve para o JS trocar só um pedaço: `🛒 Carrinho: <span id="contador-carrinho">0</span>`.
- A conta fica numa variável do JS; a tela só mostra o resultado (`contadorCarrinho.textContent = itensNoCarrinho;`).
- Função com nome e parâmetro (evita repetir código):

```js
function adicionarAoCarrinho(botao) {   // definição: não roda nada ainda
  botao.textContent = "Adicionado ✓";
  botao.disabled = true;
}

adicionarAoCarrinho(comprarBone);       // chamada: aqui "botao" vale comprarBone
```

  - O que muda entre os usos vira PARÂMETRO; o que se repete fica escrito UMA vez dentro da função.
  - Diferente do C: não diz o tipo do parâmetro nem do retorno.
  - No clique, embrulhar a chamada: `addEventListener("click", function () { adicionarAoCarrinho(comprarBone); });`. Sem o embrulho, os `()` rodariam a função NA HORA, sem clique.
- Escopo: parâmetro ou variável criada dentro de uma função só existe DENTRO dela (como variável local no C). Fora → `ReferenceError: botao is not defined`.
- Vários elementos de uma vez + laço:

```js
const botoesComprar = document.querySelectorAll(".produto button");

for (let i = 0; i < botoesComprar.length; i++) {
  const botao = botoesComprar[i];
  botao.addEventListener("click", function () {
    adicionarAoCarrinho(botao);
  });
}
```

  - `querySelectorAll("seletor de CSS")` → lista com TODAS as tags que combinam (aqui o `.` e o `#` voltam, porque é seletor de CSS).
  - Seletor específico (`.produto button`, não só `button`) para não pegar outros botões (ex.: os das abas).
  - `lista.length` = tamanho; `lista[0]` = primeiro item (começa em 0, como no C).
  - `for` igual ao do C, só que `let i` no lugar de `int i`.
  - Vantagem: produto novo é só HTML, o JS acha o botão sozinho.

## HTML: lista suspensa (`<select>`) — só para saber, não está no site

- Caixinha que abre uma lista de opções para escolher UMA:

```html
<label for="qtd-camiseta">Quantidade:</label>
<select id="qtd-camiseta">
  <option value="0">0</option>
  <option value="1" selected>1</option>
  <option value="2">2</option>
  <option value="3">3</option>
  <option value="4">4</option>
  <option value="5">5</option>
</select>
```

  - `<select>` = a caixa; cada `<option>` = uma opção da lista.
  - `value="..."` → o valor que o JS lê quando a opção é escolhida. O texto entre as tags é o que aparece na tela (podem ser diferentes, ex.: `<option value="2">Duas unidades</option>`).
  - `selected` → a opção que já vem escolhida ao abrir a página.
  - `<label for="qtd-camiseta">` → o texto que explica a caixa. O `for` tem o mesmo nome do `id` do `<select>`: clicar no texto abre a caixa (e ajuda leitores de tela).
- No JS, para saber o que foi escolhido: o evento é `"change"` (mudou a escolha), não `"click"`, e o valor fica em `.value`:

```js
const qtdCamiseta = document.getElementById("qtd-camiseta");

qtdCamiseta.addEventListener("change", function () {
  console.log(qtdCamiseta.value);   // ex.: "3"
});
```

  - Atenção: `.value` vem como TEXTO (`"3"`, com aspas). Para fazer conta, converter: `Number(qtdCamiseta.value)` → `3`.
