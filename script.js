// Configurações iniciais
alert("digite sua senha")
const senhaCorreta = "B4D1sdg5*35$";
const limiteTentativas = 3;
let sucesso = false;

// Laço de repetição para as 3 tentativas
for (let i = 1; i <= limiteTentativas; i++) {
    let senhaDigitada = prompt(`Tentativa ${i} de ${limiteTentativas}\nDigite sua senha:`);

    if (senhaDigitada === senhaCorreta) {
        alert("Senha certa");
        sucesso = true;
         // Interrompe o laço pois já acertou
    } else {
        // Se não for a última tentativa, avisa do erro
        if (i < limiteTentativas) {
            alert("Senha incorreta. Tente novamente.");
        }
    }
}

// Verificação final caso as tentativas esgotem
if (!sucesso) {
    alert("Conta bloqueada");
}