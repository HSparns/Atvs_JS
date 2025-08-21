var valorDeP = document.getElementById("dia").textContent;
console.log(valorDeP);

var seletor = document.querySelector('p').textContent;
var todosSeletores = document.querySelectorAll('p').textContent;

alert("Valor de seletor: " + seletor);
alert("Valor de todos os seletores: " + todosSeletores);

function enviar() {
var nome = document.getElementById("nome").value.toUpperCase();
var senha = document.getElementById("senha").value;
alert("nome: " + nome + " e senha: " + senha);
}