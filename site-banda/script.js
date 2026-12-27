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
const comprarCamiseta = document.getElementById("comprar-camiseta");
const comprarBone = document.getElementById("comprar-bone");
const contadorCarrinho = document.getElementById("contador-carrinho");

let itensNoCarrinho = 0;

function adicionarAoCarrinho(botao) {
  botao.textContent = "Adicionado ✓";
  botao.disabled = true;

  itensNoCarrinho = itensNoCarrinho + 1;
  contadorCarrinho.textContent = itensNoCarrinho;
}

comprarCamiseta.addEventListener("click", function () {
  adicionarAoCarrinho(comprarCamiseta);
});

comprarBone.addEventListener("click", function () {
  comprarBone.textContent = "Adicionado ✓";
  comprarBone.disabled = true;

  itensNoCarrinho = itensNoCarrinho + 1;
  contadorCarrinho.textContent = itensNoCarrinho;
});
