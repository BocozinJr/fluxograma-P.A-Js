document.getElementById('inputBtn1P2').onclick = function () {
    let celsius = document.getElementById('inputGraus').value;

    resultado = (celsius * 1.8) + 32

    document.getElementById('ExibidorP2').textContent = resultado + "°F"
}