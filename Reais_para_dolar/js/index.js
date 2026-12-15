/*algoritmo "Reais_para_dolar"
var
   reais, dolar : real

inicio
   Escreva("Quantos reais eu tenho? ")
   leia(reais)
   dolar <- reais / 5
   Escreva("isso é que tenho em dolar: ",dolar)


fimalgoritmo
*/

// ============ VARIÁVEIS =========
const pergunta = document.querySelector('#texto');
const inputCaixaValor = document.querySelector('#inputValor');
const form = document.querySelector('#form');
const resultado = document.querySelector('#resultado');

// =========== FUNÇÕES ==============
function enviar(e) {
   e.preventDefault();

   const valorReais = Number(inputCaixaValor.value);
   const dolar = valorReais / 5.20;
   resultado.textContent = ` Isso é o que tenho em Dólares $${dolar.toFixed(2)}`;

   inputCaixaValor.value = "";
   inputCaixaValor.focus();
}

// =========== EVENTOS ==============
pergunta.textContent = `Quantos reais eu tenho?`;
form.addEventListener('submit', enviar);

