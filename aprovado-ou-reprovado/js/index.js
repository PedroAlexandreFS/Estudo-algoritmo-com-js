/*Algoritmo "Aprovado ou reprovado"

Var
   N1, N2, M : real


Inicio
   Escreva("digite a primeira nota: ")
   leia(N1)
   Escreva("digite a segunda nota: " )
   leia(N2)
   M <- (n1 + n2) / 2
   Escreval("Sua média é: ",M)
   se (M >= 7) entao
      Escreva("Aprovado")
   senao
      se (M >= 5) e (M < 7) entao
         EScreva("Recuperação")
      senao
         Escreva("Reprovado")
      fimse
   fimse



Fimalgoritmo

*/

"use strict"


// =========== VARIAVEIS ============
const pergunta = document.querySelector('#textoNota');
const caixaInput = document.querySelector('#valorNota');
const formu = document.querySelector('#formu');
const resposta = document.querySelector('#resposta');

let controle = 1;

// =========== OBJETOS ============
const nota = {
   nota1: 0,
   nota2: 0,
   M: 0
}

// ============== FUNÇÕES ==============
function proximaPergunta(texto) {
   pergunta.textContent = texto;
   caixaInput.value = "";
   caixaInput.focus();
}

function avancarEtapa(textoPergunta) {
   proximaPergunta(textoPergunta);
   controle++;
}

function resultadoFinal(M) {
   if (M >= 7) return `Sua Média foi ${M.toFixed(1)} você foi Aprovado.`;
   if (M < 7) return `Sua Média foi ${M.toFixed(1)} você foi Reprovado.`;
}

function reiniciar() {
   controle = 1;
   proximaPergunta(`qual a primeira nota ? `);
}

function calculo({ nota1, nota2 }) {
   return (nota1 + nota2) / 2;
}

function enviar(e) {

   e.preventDefault();
   const valorInput = Number(caixaInput.value);

   if (controle === 1) {

      nota.nota1 = valorInput;
      avancarEtapa(`qual a segunda nota?`)
      return

   }

   if (controle === 2) {

      nota.nota2 = valorInput;
      nota.M = calculo(nota);
      calculo(nota);
      resposta.textContent = resultadoFinal(nota.M);
      reiniciar();
   }


}


// =========== EVENTOS ==============
reiniciar();
formu.addEventListener('submit', enviar);


