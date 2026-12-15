/*Algoritmo "SOMADORNUMERICO"

Var
   contador,Numero, Soma, maior ,menor: inteiro

Inicio
   contador <- 0
   Enquanto (contador < 10) faca
      Escreval("Digite um numero:")
      leia(Numero)
      se (Numero > maior) entao
         maior <- Numero
      fimse
      se (Numero < menor) entao
         menor <- Numero
      fimse
      Soma <- Soma + Numero
      contador <- contador + 1

   fimenquanto
   Escreval("aqui a soma de todos os numeros é: ", Soma)
   Escreval("Esse foi o maior numero digitado: ",maior)
   Escreva("Esse é menor numero digitado: ",menor)


Fimalgoritmo

*/


// =========== VARIAVEIS =============

const inputCaixa = document.querySelector('#Digit');
const resultado = document.querySelector('#Sresul');
const form = document.querySelector('#form');

let soma = 0;
let maior = -Infinity;
let menor = Infinity;
let contador = 0;


// ========== FUNÇÕES ================
function enviar(e) {
   e.preventDefault();
   if (contador < 10) {
      const numero = Number(inputCaixa.value);
      calculo(numero);
      geradorFrases(numero);

   }

   function calculo(numero) {

      if (numero > maior) maior = numero;
      if (numero < menor) menor = numero;

      soma += numero;
      contador++;
   }

   function geradorFrases(numero) {
      const div = document.createElement('div');
      div.innerHTML += `
                <strong>${contador} vez Número: ${numero}</strong><br>
                Soma Parcial : ${soma} | Maior Número até agora: ${maior} |  Menor até agora ${menor}
            `;
      resultado.appendChild(div);

      inputCaixa.value = "";
      inputCaixa.focus;
   }



}



// ========== EVENTOS ================
form.addEventListener('submit', enviar);