const botaoLoja = document.getElementById("botao-loja");
const botaoInicio = document.getElementById("botao-inicio");
const abaLoja = document.getElementById("aba-loja");
const abaInicio = document.getElementById("aba-inicio");
const menu = document.getElementById("menu");

botaoLoja.addEventListener("click", function () {
  abaInicio.classList.add("escondida");
  menu.classList.add("escondida");
  abaLoja.classList.remove("escondida");
  botaoInicio.classList.remove("ativa");
  botaoLoja.classList.add("ativa");
});

botaoInicio.addEventListener("click", function () {
  abaInicio.classList.remove("escondida");
  menu.classList.remove("escondida");
  abaLoja.classList.add("escondida");
  botaoInicio.classList.add("ativa");
  botaoLoja.classList.remove("ativa");
});

// Loja: carrinho
const produtos = document.querySelectorAll(".produto");
const contadorCarrinho = document.getElementById("contador-carrinho");

let itensNoCarrinho = 0;

function mudarCarrinho(mudanca) {
  itensNoCarrinho = itensNoCarrinho + mudanca;
  contadorCarrinho.textContent = itensNoCarrinho;
}

for (let i = 0; i < produtos.length; i++) {
  const produto = produtos[i];
  const botaoComprar = produto.querySelector(".comprar");
  const caixaQuantidade = produto.querySelector(".quantidade");
  const numero = produto.querySelector(".numero");

  let quantidade = 0;

  botaoComprar.addEventListener("click", function () {
    quantidade = 1;
    numero.textContent = quantidade;

    botaoComprar.classList.add("escondida");
    caixaQuantidade.classList.remove("escondida");

    mudarCarrinho(1);
  });
}
