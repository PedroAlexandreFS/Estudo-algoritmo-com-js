/*Algoritmo "par ou impar"

Var

   N:inteiro


Inicio

   Escreva("Escolha um número: ")
   leia(N)
   se (N % 2 = 0) entao
      Escreva("Número é par")
   senao
      Escreva("Número é impar")
   fimse


Fimalgoritmo
*/


// ============ VARIÁVEIS =============
const pergunta = document.querySelector('#texto');
const caixaInput = document.querySelector('#caixaInput');
const form = document.querySelector('#form');
const resultado = document.querySelector('#texto2');

// ============ FUNÇÔES ===============
function resultadoFinal(valor) {

   if (valor % 2 === 0) return 'O número é par';
   return 'O número é impar';

}

function enviar(e) {

   e.preventDefault();
   const valor = Number(caixaInput.value);
   resultado.textContent = resultadoFinal(valor);
   caixaInput.value = "";
   caixaInput.focus();

}
// ============== EVENTOS ==================
form.addEventListener('submit', enviar);
pergunta.textContent = "Escolha um número: "