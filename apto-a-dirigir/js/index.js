/*Algoritmo "apto � dirigir"

Var
   Nnasc, nat, Idade: real

Inicio
   Escreva("Em que ano nasceu? ")
   leia(Nnasc)
   Escreva("qual o ano atual? ")
   leia(Nat)
   idade <- Nat - Nnasc
   Escreval("sua idade � ",Idade)
   se (Idade >= 18) entao
      Escreva("voc� est� apto pra tirar a carteira")
   senao
      Escreva("voc� n�o est� apto para dirigir")
   fimse


Fimalgoritmo
*/

"use strict"

// =========== VARIAVEIS ===============
const pergunta = document.querySelector('#pergunta');
const caixaInput = document.querySelector('#resposta');
const form = document.querySelector('#form');
const resultado = document.querySelector('#resultado');

let controle = 1;

// =========== OBJETOS ===============
const pessoa = {
    AnoNasceu: 0,
    AnoAtual: 0,
    idade: 0
}
// ============== FUNÇÕES ==============
function proximaPergunta(texto) {
    pergunta.textContent = texto;
    caixaInput.value = "";
    caixaInput.focus();
}

function avancarEtapa(perguntaTexto) {
    proximaPergunta(perguntaTexto);
    controle++;
}

function calculo({ AnoNasceu, AnoAtual }) {

    return AnoAtual - AnoNasceu;
}

function resultadoIdade(idade) {
    if (idade >= 18) return `sua idade é ${idade}, você está apto para dirigir. `;
    return `sua idade é ${idade}, você não está apto para dirigir.`;
}

function reiniciar() {
    controle = 1;
    proximaPergunta('Qual o Ano de Nascimento?')

}

function enviar(e) {

    e.preventDefault();

    const valorInput = caixaInput.value;
    if (controle === 1) {

        pessoa.AnoNasceu = Number(valorInput);
        avancarEtapa(`Qual o ano Atual?`);
        return
    }

    if (controle === 2) {
        pessoa.AnoAtual = Number(valorInput);
        pessoa.idade = calculo(pessoa);
        resultado.textContent = resultadoIdade(pessoa.idade);
        reiniciar();
    }
}

// ============== EVENTOS ===============
reiniciar();
form.addEventListener('submit', enviar);
