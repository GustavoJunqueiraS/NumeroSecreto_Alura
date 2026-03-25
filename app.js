// Lista que impede que o número se repita
let listaDeNumerosSorteados = [];
let numeroLimite = 10;

let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1;

mensagemInicial();
// Função para gerar o texto do título e da descrição do jogo
function gerarTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

}

function mensagemInicial(){
    gerarTexto('h1', 'Jogo do número secreto!');
    gerarTexto('p', 'Escolha um número entre 1 e 10');
}

// Faz a verificação do chute do usuário ao apertar o botão "Chutar"
function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto){
        gerarTexto('h1', 'Parabéns, você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto em ${tentativas} ${palavraTentativa} !`;
        gerarTexto('p', mensagemTentativas);

        // Habilita o botão de reiniciar e desabilita o botão de chutar
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('botaoChute').setAttribute('disabled', true);
    }else {
        tentativas ++;
        limparCampo();
        if(chute > numeroSecreto){
            gerarTexto('p', 'O número secreto é menor');
        }else {
            gerarTexto('p', 'O número secreto é maior');
        }
    }
}

// Limpa o campo de input para o próximo chute
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

// Gera o número secreto entre 1 e 10
function gerarNumeroSecreto() {
   let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
   let elementosNaLista = listaDeNumerosSorteados.length;

    if (elementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    
   if (listaDeNumerosSorteados.includes(numeroEscolhido)){
      return gerarNumeroSecreto(); 
   }else{
      listaDeNumerosSorteados.push(numeroEscolhido);
      console.log(listaDeNumerosSorteados);
      return numeroEscolhido;
   }
}

// Reinicia o jogo 
function reiniciarJogo() {
    numeroSecreto = gerarNumeroSecreto();
    tentativas = 1;
    limparCampo();
    mensagemInicial();

    // Habilita o botão de chutar e desabilita o botão de reiniciar
    document.getElementById('reiniciar').setAttribute('disabled', true);
    document.getElementById('botaoChute').removeAttribute('disabled');
}


