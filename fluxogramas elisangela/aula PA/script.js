

document.getElementById("inputBtnF1").onclick = function () {
    numero1 = document.getElementById('inputNum1F1').value;
    numero2 = document.getElementById('inputNum2F1').value;
    numero3 = document.getElementById('inputNum3F1').value;

    const numeros = [numero1, numero2, numero3].sort((a,b) => a - b)

    document.getElementById('ExibidorF1').textContent = `Os números são: ${numeros}`
}

