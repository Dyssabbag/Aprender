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
