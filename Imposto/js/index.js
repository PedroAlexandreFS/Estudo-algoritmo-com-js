/*Algoritmo "imposto"

Var
imposto,valor:real


Inicio
Escreva("valor dos itens: ")
leia(valor)
imposto <- valor + (valor * 60) / 100
Escreva("Seus itens com imposto: ", imposto)

Fimalgoritmo

*/

"use strict"

// ============== VARIAVEIS ===============
const valorItem = document.querySelector('#textoItens');
const inputCaixaValor = document.querySelector('#inputValor');
const form = document.querySelector('#form');
const resultado = document.querySelector('#resultado');

// ============== FUNÇÕES =================
function enviar(e) {

    e.preventDefault();
    const inputValor = Number(inputCaixaValor.value);
    const imposto = inputValor + (inputValor * 60) / 100;
    resultado.textContent = `o valor é de:  ${imposto.toFixed(2)}  com imposto de 60%.`;
    inputCaixaValor.value = "";
    inputCaixaValor.focus();

}
// ========== EVENTOS ===============
valorItem.textContent = "Valor dos itens:";
form.addEventListener('submit', enviar);