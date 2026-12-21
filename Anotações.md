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
