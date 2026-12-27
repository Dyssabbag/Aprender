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

comprarCamiseta.addEventListener("click", function () {
    console.log(comprarCamiseta.textContent);
    comprarCamiseta.textContent = "Adicionado ✓";
    console.log(comprarCamiseta.textContent);
    comprarCamiseta.disabled = true;
});
