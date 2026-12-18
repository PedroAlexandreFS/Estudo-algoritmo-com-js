/*Algoritmo "criançaEsperança"

Var
   D, valor:Inteiro

Inicio

   Escreval("--------------------------")
   Escreval("    Criança Esperança     ")
   Escreval("--------------------------")
   Escreval(" Muito obrigado por ajudar ")
   Escreval("[1] para doar 10$")
   Escreval("[2] para doar 25$")
   Escreval("[3] para doar 50$")
   Escreval("[4] para doar outros valores")
   Escreval("[5] para cancelar")
   leia(D)
   Escolha D
   caso 1
      valor <- 10
   caso 2
      valor <- 25
   caso 3
      valor <- 50
   caso 4
      Escreva("insirar o valor para doação: ")
      leia(valor)
   caso 5
      valor <- 0
   fimescolha
   Escreval(" ----------------------------")
   Escreval("Seu valor da doação é: ",valor)




Fimalgoritmo
*/

"use strict"

// ============= VARIAVEIS ===============
const resultado = document.querySelector("#resultado");
const form = document.querySelector("#form");
const escolhar = document.querySelector('#doar');


// ============= OBJETOS ================
const doacao = {
   "1": "10",
   "2": "25",
   "3": "50",
   "4": "outros valores",
   "5": "cancelar"

};


// ============ FUNÇÕES =================
function enviar(e) {

   e.preventDefault();

   const valorEscolhido = Number(escolhar.value);
   const valordoacao = doacao[valorEscolhido];

   if (valorEscolhido === 4) return novoInput();
   if (valorEscolhido === 5) return resultado.textContent = `Doação Cancelada`;
   return resultado.textContent = `o valor doado foi R$${valordoacao}`;


}

function novoInput() {

   const inputExiste = document.querySelector('#inputExiste');

   if (!inputExiste) {

      const novoInput = document.createElement("input");
      novoInput.type = 'number';
      novoInput.id = 'inputExiste';
      novoInput.placeholder = 'Digite o valor';


      resultado.textContent = `Digite o valor desejado :`;
      resultado.appendChild(novoInput);
      novoInput.focus();
   } else {

      const valorDigitado = inputExiste.value;

      if (valorDigitado === "" || valorDigitado <= 0)
         return alert("Por favor, digite um valor válido");
      return resultado.textContent = `o valor doado foi R$${valorDigitado}`;

   }

}

// ============ EVENTOS =================
form.addEventListener('submit', enviar);