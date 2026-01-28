
//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um número entre 1 e 10';
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
function gerarNumero () { 
  let numeroEscolhido = parseInt(Math.random()* numeroLimite + 1);
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

  if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNumero();
  } else {
    listaDeNumerosSorteados.push(numeroEscolhido);
    console.log(listaDeNumerosSorteados);
    return numeroEscolhido;
  }
  
}

function limparCampo() {
  chute = document.querySelector("input");
  chute.value = "";
}

function escreverTextoNaTela (tag, texto) { 
  let campo = document.querySelector(tag);
  campo.innerHTML = texto ;
  responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}

function reiniciarJogo() {
    numeroSecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial()
    document.getElementById("reiniciar").setAttribute("disabled",true)
}

function exibirMensagemInicial(){
    escreverTextoNaTela('h1', 'Jogo do Número Secreto');
    escreverTextoNaTela('p', 'Escolha um número de 1 a 10'); 
}
exibirMensagemInicial()

let numeroSecreto = gerarNumero();
let mensagemTentativas
let palavraTentativa
let tentativas = 1

function verificarChute() {
  let chute = document.querySelector('input').value;
  console.log(chute == numeroSecreto);

  palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
  mensagemTentativas = `Você descobriu o Número Secreto com ${tentativas} ${palavraTentativa}!!`;

  if (chute == numeroSecreto) {
    escreverTextoNaTela('h1','Acertou!!');
    escreverTextoNaTela('p', mensagemTentativas);
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    if (chute > numeroSecreto) {
      escreverTextoNaTela('p', `O número secreto é menor que ${chute}`);
    } else {
      escreverTextoNaTela('p', `O número secreto é maior que ${chute}`);
      }
      tentativas++
      limparCampo();
    } 
  }
  
  