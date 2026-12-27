const botaoLoja = document.getElementById("botao-loja");
const botaoInicio = document.getElementById("botao-inicio");
const abaLoja = document.getElementById("aba-loja");
const abaInicio = document.getElementById("aba-inicio");

botaoLoja.addEventListener("click", function () {
  abaInicio.classList.add("escondida");
  abaLoja.classList.remove("escondida");
});

botaoInicio.addEventListener("click", function () {
  console.log("Clicou no Início!");
});
