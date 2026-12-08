/*

Algoritmo "Emprestimo"

Var
valorE, Qparcelas,juros, valorP : real



Inicio

 Escreva("qual o valor do seu Emprestimo: ")
 leia(valorE)
 
 juros <- (valorE * 20) / 100
 valorE <- valorE + juros
 Escreval("valor do emprestimo a pagar vai ficar: ", valorE, " com o juros de 20%")
 Escreva("quantidades de parcelas a ser pagar: ")
 leia(Qparcelas)
 valorP <- valorE/ Qparcelas
 Escreva("valor da parcelar será de ",Qparcelas,"x de: ",valorP)
 

Fimalgoritmo
*/


// ========= VARIAVEIS ============
const inputCaixa = document.querySelector("#inputTexto");
const form = document.querySelector('#form');
const btnConfimar = document.querySelector("#btn-confirmar");
const parcelas = document.querySelector("#parcelas");



// ========== FUNÇÕES ==============

function calcularJuros() {
    let inputTexto = Number(inputCaixa.value);
    let juros = (inputTexto * 20) / 100;
    inputTexto += juros;

    return inputTexto + juros;
}

function enviar(e) {

    e.preventDefault();

    let valorJuros = calcularJuros();


    //mostrando o valor com juros para o usuario
    document.querySelector("#texto2").textContent = `valor do emprestimo a pagar vai ficar: R$ ${valorJuros}  com o juros de 20%`;

    //perguntando a quantidade de parcelas 
    document.querySelector("#texto3").textContent = `Em quantas parcelas: R$ ${valorJuros.toFixed(2)} `;

}


function confirmar() {


    let valorJuros = calcularJuros();
    let qtParcelas = parcelas.value;
    let valorParcelado = valorJuros/ qtParcelas;


    document.querySelector("#texto4").innerHTML = `O valor parcelado ficou: R$ ${valorParcelado.toFixed(2)}`;

}


// =========== EVENTO ==============
form.addEventListener('submit', enviar);
btnConfimar.addEventListener('click', confirmar);










