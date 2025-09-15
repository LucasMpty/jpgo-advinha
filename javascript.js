let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 7;

function startGame() {
    let chute = parseInt(document.getElementById("chute").value);

        if (chute < 1 || chute > 100 || isNaN(chute)) {
        alert("Digite um número entre 1 e 100!");
        return; 
    }

    if (tentativas > 0) {
        if (chute === numeroSecreto) {
            document.getElementById("dicas").textContent = "🎉 Parabéns! Você acertou!";
        } else if (chute > numeroSecreto) {
            document.getElementById("dicas").textContent = "O número secreto é menor!";
        } else {
            document.getElementById("dicas").textContent = "O número secreto é maior!";
        }
        
        tentativas--;
        document.getElementById("tentativas").textContent = "Tentativas restantes: " + tentativas;
    } else {
        document.getElementById("dicas").textContent = "😢 Acabaram as tentativas! O número era " + numeroSecreto;
    }
}
