/*Algoritmo "convesor_f_c"

Var

   far,cel: real


Inicio
   Escreva("qual é a temperatura aqui? ")
   leia(far)
   cel <- (far - 32) / 1.8
   Escreva("Em celsius é: ", cel:4:1)

Fimalgoritmo
*/

"use strict"

// =========== VARIAVEIS ===========
const inputFar = document.querySelector("#textoinput");
const pergunta = document.querySelector("#texto");
const form = document.querySelector("#for");
const resultado = document.querySelector('#resultado');
let cel = 0;

//============ FUNÇÕES =============
function converter(e) {

   e.preventDefault();

   let far = Number(inputFar.value);
   cel = (far - 32) / 1.8;
   resultado.textContent = `A temperatura é ${cel.toFixed(1)} °c`;
}

// ============ EVENTOS ==============
pergunta.textContent = `Qual é a temperatura aqui?`;
form.addEventListener('submit', converter)
