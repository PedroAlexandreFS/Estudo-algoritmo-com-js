/*algoritmo "IDADE"
var

   Anoat, AnoN, Idade : inteiro

inicio
   Escreva("Em que ano nasceu? ")
   leia(AnoN)
   Escreva("Em que ano estamos? ")
   leia(Anoat)
   Idade <- Anoat - AnoN
   Escreval("Sua idade é : ",Idade)
   se (Idade >= 18) entao
      Escreva("você está na maioridade.")
   senao
      Escreva("você é menor de idade.")
   fimse




fimalgoritmo
*/

"use strict"
// ============= VARIAVEIS ==============
const pergunta = document.querySelector('#AnoNascimento');
const inputCaixaNasci = document.querySelector('#inputAnoNascimento');
const form = document.querySelector('#form');
const resultado = document.querySelector('#resultado');
let controle = 1;


// ============= OBJETOS ================
const idade = {
   anoNascimento: 0,
   anoAtual: 0
}


// ============ FUNÇÕES =================
function proximaPergunta(texto) {
   pergunta.textContent = texto;
   inputCaixaNasci.value = "";
   inputCaixaNasci.focus();


}
function avancarEtapa(textoproPergunta) {

   proximaPergunta(textoproPergunta);
   controle++;

}

function enviar(e) {

   e.preventDefault();

   const valorInput = inputCaixaNasci.value.trim();
   
   if (valorInput || isNaN(valorInput) || Number(valorInput) <= 0) {
      resultado.textContent = `Por favor, Digite um ano Válido.`;
      inputCaixaNasci.focus();
      return
   }

   if (controle === 1) {
      idade.anoNascimento = Number(valorInput);
      avancarEtapa('Qual o ano atual?')
      return
   }

   idade.anoAtual = Number(valorInput);
   const dif = idade.anoAtual - idade.anoNascimento;
   resultado.textContent = `Sua idade é ${dif} Anos.`

   controle = 1;
   avancarEtapa('Em que ano voçê nasceu?');



}


// ============ EVENTOS ================
pergunta.textContent = "Em que ano você nasceu? ";
form.addEventListener('submit', enviar);

