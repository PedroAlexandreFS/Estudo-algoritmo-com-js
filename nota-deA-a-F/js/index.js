/*Algoritmo "nota de A a F"

Var
   Nota: real


Inicio
   Escreva("qual foi sua primeira nota (0 a 1000)? ")
   leia(Nota)
   se (Nota <= 1000) e (Nota >= 900) entao
      EscrevaL("Sua nota foi A")
   senao
      se (Nota < 900) e (Nota >= 800) entao
         EscrevaL("Sua nota foi B")
      senao
         se (Nota < 800) e (Nota >=700) entao
            Escreval("Sua nota foi C")
         senao
            se (Nota < 700) e (Nota >= 600) entao
               EscrevaL("Sua nota foi D")
            senao
               se (Nota < 600) e (Nota >= 450) entao
                  Escreval("Sua nota foi E")
               senao
                  EScreval("Sua nota foi F")
               fimse
            fimse

         fimse
      fimse
   fimse


Fimalgoritmo
*/

"use strict"

// =========== VARIÁVEIS ==============
const pergunta = document.querySelector('#texto');
const caixaInput = document.querySelector('#inputNota');
const form = document.querySelector('#form');
const NotaR = document.querySelector('#resposta');

// ============= FUNÇÕES  ===============
function enviar(e) {
   e.preventDefault();
   const nota = Number(caixaInput.value);
   const classi = classificacao(nota);
   NotaR.textContent = classi;
   caixaInput.value = "";
   caixaInput.focus();
}

function classificacao(nota) {
   if (nota >= 900) return `Sua nota é ${nota} e foi A`
   if (nota >= 800) return `Sua nota é ${nota} e foi B`
   if (nota >= 700) return `Sua nota é ${nota} e foi C`
   if (nota >= 600) return `Sua nota é ${nota} e foi D`
   if (nota >= 450) return `Sua nota é ${nota} e foi E`
   return `Sua nota é ${nota} e foi F`
}


// ============= EVENTOS ==============
pergunta.textContent = `qual foi sua Nota? (0 a 1000) `;
form.addEventListener('submit', enviar);