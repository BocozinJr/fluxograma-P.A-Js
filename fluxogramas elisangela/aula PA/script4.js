document.getElementById('inputBtnF4').onclick = function () {
    const salariobase = parseInt(document.getElementById('inputNum1F4').value);
    const dependentes = parseInt(document.getElementById('inputNum2F4').value);

    const salariolimite = 1980.38;
    const valordependente = 67.54;

    if(salariobase <= salariolimite) {
        salariofamilia = valordependente * dependentes
        document.getElementById('ExibidorF4').textContent = `O valor do seu salário família é  R$${salariofamilia}`;
    }
    else {
        document.getElementById('ExibidorF4').textContent = `Você não tem direito ao salário família.`
    }
}