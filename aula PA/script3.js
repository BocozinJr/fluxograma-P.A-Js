document.getElementById('inputBtnF3').onclick = function () {
    idade = document.getElementById('inputAge').value
    
    if (idade >= 18) {
        document.getElementById('ExibidorF3').textContent = `Você já pode tirar a Carteira de Motorista.`;
    }
    else {
        document.getElementById('ExibidorF3').textContent = `Você ainda não pode tirar a Carteira de Motorista.`;
    }
}
