/*
Algoritmo "IMC com condicional"

Var
   A, P, IMC : real


Inicio
   Escreva("qual a sua altura (M)? ")
   leia(A)
   Escreva("qual o seu peso (Kg)?" )
   leia(P)
   IMC <- p / (A ^ 2)
   Escreval("O imc é: ", IMC:5:2)
   se (IMC < 17) entao
      Escreva("Muito abaixo do peso")
   senao
      se (IMC >= 17) e (IMC < 18.5) entao
         Escreva("Abaixo do peso")
      senao
         se (IMC >= 18.5) e (IMC < 25) entao
            Escreva("peso ideal")
         senao
            se (IMC >= 25) e (IMC < 30) entao
               Escreva("sobrepeso")
            senao
               se (IMC >= 30) e (IMC < 35) entao
                  Escreva("obesidade")
               senao
                  se (IMC >= 35) e (IMC < 40) entao
                     Escreva("obesidade servera")
                  senao
                     Escreval("obesidade morbida")
                  fimse
               fimse
            fimse
         fimse
      fimse
   fimse
*/


"use strict";



// ============== VARIAVEIS ================
const pergunta = document.querySelector('#Altura');
const caixaInput = document.querySelector('#inputAltura');
const respostas = document.querySelector('#resultado');
const Form = document.querySelector('#form');

let controle = 1;

// ========= OBJETOS ===========

const peso = {
   valorAltura: 0,
   valorPeso: 0
}

// ======== FUNÇÕES ==========
function proximapergunta(texto) {

   pergunta.textContent = texto;
   caixaInput.value = "";
   caixaInput.focus();

}

function avancarEtapa(textoPergunta) {
   proximapergunta(textoPergunta);
   controle++;
}

function enviar(e) {

   e.preventDefault();
   const valorInput = caixaInput.value;
   if (controle === 1) {

      peso.valorAltura = Number(valorInput);
      avancarEtapa('Qual a seu peso? (kg)');
      if (peso.valorAltura > 3) {
         peso.valorAltura = peso.valorAltura / 100;
      }

      return

   }

   peso.valorPeso = Number(valorInput);
   imcResultado()
   reiniciar()

}

function classificação(imc) {
   if (imc < 18.5) return `Está abaixo do peso!`;
   if (imc < 25) return `Está com peso normal!`;
   if (imc < 30) return `Está com sobrepeso!`;
   if (imc < 35) return `Está com obesidade grau 1!`;
   if (imc < 40) return `Está com obesidade grau 2!`;
   return `Está com obsidade grau 3!`;
}

function imcResultado() {

   imc = peso.valorPeso / (peso.valorAltura ** 2);
   const texto = classificação(imc);
   respostas.textContent = `seu imc é: ${imc.toFixed(2)} ${texto}`

}

function reiniciar() {
   controle = 1;
   peso.valorAltura = 0;
   peso.valorAltura = 0;
   proximapergunta('Qual a sua altura? (CM)');
}


// ========== EVENTOS =============
reiniciar();
Form.addEventListener('submit', enviar);


