function saudar() {
    let nome = document.getElementById("nome").value;
    let resultado = document.getElementById("resultado");

    if (nome === "") {
        resultado.innerText = "Digite um nome!";
    } else {
        resultado.innerText = "Olá, " + nome + "! 👋";
    }
}
