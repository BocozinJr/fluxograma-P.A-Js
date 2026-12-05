document.getElementById('inputBtn1P1').onclick = function() {
    let n1 = parseInt(document.getElementById('inputNum1P1').value);
    let n2 = parseInt(document.getElementById('inputNum2P1').value);

    if(n1 > n2) {
        document.getElementById('ExibidorP1').textContent = "A é maior"
    }
    else if (n1 < n2) {
        document.getElementById('ExibidorP1').textContent = "A é menor"
    }
}