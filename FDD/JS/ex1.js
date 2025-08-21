function clique() {
    alert("Você clicou no botão")

}

function entrar() {
    alert("Você está dentro da área do quadrado")
}

function dois() {
    alert("Você clicou duas vezes no quadrado mano! :D")
}

function saer() {
    alert("Duas vezes! Você é um guerreiro!")
}

function baixo() {
    alert("Você foi sobre o elemento? Legal!")
}

function emcema() {
    alert("Você apertou e soltou o botão! :O")
}

function esquerda() {
    alert("Você clicou com o botão direito no elemento! Quanta coisa!")
}

function mover(event){
    var x = event.clientX
    var y = event.clientY
    document.getElementById(move). textContent = ("A posição X" + x + "A posição Y" + y);
}