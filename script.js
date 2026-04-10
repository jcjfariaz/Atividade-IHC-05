const rodadasRegistradas = [];
function onButtonClick() {
    const input = document.getElementById("input-task-name");
    const valorRodada = input.value.trim(); 
    const listTaskElement = document.getElementById("ul-task");

    if (valorRodada === "") {
        alert("Por favor, digite um número de rodada.");
        return;
    }

    if (rodadasRegistradas.includes(valorRodada)) {
        alert("Esta rodada já foi registrada!");
        return;
    }
    rodadasRegistradas.push(valorRodada);

    const itemElement = document.createElement("li");
    itemElement.innerText = "Quantidade de Rodadas: " + valorRodada;
    listTaskElement.appendChild(itemElement);
    input.value = "";
}

function addPoints(pontosDaAcao) {
    const inputPontos = document.getElementById('input-pontos');
    let pontuacaoAtual = parseInt(inputPontos.value) || 0;

    pontuacaoAtual += pontosDaAcao;
    
    inputPontos.value = pontuacaoAtual;
}