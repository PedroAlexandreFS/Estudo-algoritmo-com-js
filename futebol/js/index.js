/*Algoritmo "Futebol"

Var

   gol1,gol2, dif : inteiro
   time1, time2 : caractere


Inicio
   Escreva("qual time um? ")
   leia(Time1)
   Escreva("qual time dois? ")
   leia(Time2)
   EScreval("----------------------------")
   Escreval("O jogo vai ser ",Time1," X ",Time2)
   Escreva("quantos gols o ",Time1," vai fazer? ")
   leia(gol1)
   Escreva("quantos gols o ",Time2," vai fazer? ")
   leia(gol2)
   dif <- abs(gol1 - gol2)
      Escolha dif
              caso 1,2
                   Escreva("Foi um jogo normal")
              caso 3,4
                   Escreva("Foi um jogaço")
              caso,5,6
                   Escreva("Foi um jogo fanstatico")
              outrocaso
                   Escreva("Foi um jogo surreal")
              fimescolha



Fimalgoritmo

*/

"use strict"

// ============= VARIAVEIS =============
const pergunta = document.querySelector('#pergunta');
const caixaInput = document.querySelector('#time1Valor');
const form = document.querySelector('#form');
const resultado = document.querySelector('#times');


let controle = 1;
const partida = {
     time1: '',
     time2: '',
     gol1: 0,
     gol2: 0

};

// ============== FUNÇÕES =================

function ProximaPergunta(texto) {
     pergunta.textContent = texto;
     caixaInput.value = "";
     caixaInput.focus();
}


function gerarResult({ time1, gol1, time2, gol2 }) {

     const dif = Math.abs(gol1 - gol2);
     if (dif === 0) {
          return `O jogoentre ${partida.time1} e ${partida.time2} terminou empatado em ${partida.gol1} X ${partida.gol2}`;

     }

     const resultadodescricao = {
          1: 'um jogaço',
          2: 'um jogaço',
          3: 'um jogo fanstástico',
          4: 'um jogo fanstástico',
          5: 'um jogo incrivel',
          6: 'um jogo incrivel'

     };

     const classificacao = resultadodescricao[dif] || 'Um jogo surreal'
     return `O jogo foi ${partida.time1} : ${partida.gol1} X ${partida.time2}: ${partida.gol2} foi ${classificacao}`;



}
function avancarEtapa(textoproPergunta) {
     ProximaPergunta(textoproPergunta);
     controle++

}
function enviar(e) {

     e.preventDefault();
     const valorinput = caixaInput.value.trim();

     if (controle === 1) {

          partida.time1 = valorinput;
          avancarEtapa("qual o segundo time");
          return

     }

     if (controle === 2) {

          partida.time2 = valorinput;
          resultado.textContent = `O jogo vai ser ${partida.time1} X ${partida.time2} `;
          avancarEtapa(`quanto o ${partida.time1} marcou?`);
          return

     }
     if (controle === 3) {

          partida.gol1 = Number(valorinput);
          avancarEtapa(`quanto o ${partida.time2} marcou?`);
          return

     }

     partida.gol2 = Number(valorinput);
     resultado.textContent = gerarResult(partida);
     caixaInput.value = '';



}



// ============== EVENTOS  ===============
pergunta.textContent = `Qual o primeiro time? `;
form.addEventListener('submit', enviar);



