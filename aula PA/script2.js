// SOMAR


document.getElementById('inputBtn1F2').onclick = function () {
n1 = parseInt(document.getElementById('inputNum1F2').value);
n2 = parseInt(document.getElementById('inputNum2F2').value);
n3 = parseInt(document.getElementById('inputNum3F2').value);
n4 = parseInt(document.getElementById('inputNum4F2').value);

    let resultado = n1 + n2 + n3 + n4;
    document.getElementById('ExibidorF2').textContent = `O resultado da soma é: ${resultado}`;  
}

// SUBTRAIR

document.getElementById('inputBtn2F2').onclick = function () {
n1 = parseInt(document.getElementById('inputNum1F2').value);
n2 = parseInt(document.getElementById('inputNum2F2').value);
n3 = parseInt(document.getElementById('inputNum3F2').value);
n4 = parseInt(document.getElementById('inputNum4F2').value);

    let resultado = n1 - n2 - n3 - n4;
    document.getElementById('ExibidorF2').textContent = `O resultado da subtração é: ${resultado}`;  
}

document.getElementById('inputBtn3F2').onclick = function () {
n1 = parseInt(document.getElementById('inputNum1F2').value);
n2 = parseInt(document.getElementById('inputNum2F2').value);
n3 = parseInt(document.getElementById('inputNum3F2').value);
n4 = parseInt(document.getElementById('inputNum4F2').value);

    let resultado = n1 * n2 * n3 * n4;
    document.getElementById('ExibidorF2').textContent = `O resultado da multiplicação é: ${resultado}`;  
}

document.getElementById('inputBtn4F2').onclick = function () {
n1 = parseInt(document.getElementById('inputNum1F2').value);
n2 = parseInt(document.getElementById('inputNum2F2').value);
n3 = parseInt(document.getElementById('inputNum3F2').value);
n4 = parseInt(document.getElementById('inputNum4F2').value);

    let resultado = Math.pow(n1, n2) + Math.pow(n3, n4);
    document.getElementById('ExibidorF2').textContent = `O resultado do calculo é: ${resultado}`;  
}