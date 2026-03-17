// =========================================================
// 1. FUNÇÃO PARA CADASTRAR (SALVAR OS DADOS)
// =========================================================
function cadastrar() {
    const email = document.getElementById('cadEmail').value;
    const senha = document.getElementById('cadSenha').value;

    if (email === "" || senha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    localStorage.setItem('usuarioEmail', email);
    localStorage.setItem('usuarioSenha', senha);

    alert("Usuário criado com sucesso!");
    window.location.href = "index.html"; 
}

// =========================================================
// 2. FUNÇÃO PARA ENTRAR (LOGIN)
// =========================================================
function entrar() {
    const emailDigitado = document.getElementById('emailLogin').value;
    const senhaDigitada = document.getElementById('senhaLogin').value;

    const emailSalvo = localStorage.getItem('usuarioEmail');
    const senhaSalva = localStorage.getItem('usuarioSenha');

    if (emailDigitado === emailSalvo && senhaDigitada === senhaSalva) {
        localStorage.setItem('estaLogado', 'sim');
        window.location.href = "home.html"; 
    } else {
        alert("E-mail ou senha incorretos!");
    }
}

// =========================================================
// 3. FUNÇÃO PARA TOCAR MÚSICA (O DJ DO SITE)
// =========================================================

function tocarMusica(caminhoCompleto) {
    const player = document.getElementById('playerAudio');

    // 1. Se o usuário clicar em uma música diferente, o player troca o 'src'
    // O comando .load() garante que a troca seja limpa e rápida
    player.src = caminhoCompleto; 
    player.load(); 

    // 2. Dá o play na nova música
    player.play()
        .then(() => {
            console.log("Tocando agora: " + caminhoCompleto);
        })
        .catch(error => {
            alert("Erro ao carregar o arquivo: " + caminhoCompleto);
        });
}

// =========================================================
// FUNÇÃO PARA PAUSAR
// =========================================================
// 1. LISTA DE MÚSICAS: Adicione aqui os nomes dos arquivos na ordem que quiser
const minhaPlaylist = ['Batida1.mp3', 'Batida2.mp3'];
let indiceAtual = 0; // Começa na primeira música (0)

// FUNÇÃO PARA TOCAR OU PAUSAR (2 em 1)
function alternarPlayPause() {
    const player = document.getElementById('playerAudio');
    const btnPause = document.querySelector('.btn-pause');

    if (player.paused) {
        player.play();
        btnPause.innerText = "⏸️ PAUSAR";
    } else {
        player.pause();
        btnPause.innerText = "▶️ CONTINUAR";
    }
}

// FUNÇÃO PARA TOCAR UMA MÚSICA ESPECÍFICA (DOS CARDS)
function tocarMusica(caminho) {
    const player = document.getElementById('playerAudio');
    // Atualiza o índice para saber qual música da lista está tocando
    indiceAtual = minhaPlaylist.indexOf(caminho);
    
    player.src = caminho;
    player.load();
    player.play();
    document.querySelector('.btn-pause').innerText = "⏸️ PAUSAR";
}

// FUNÇÃO PRÓXIMA MÚSICA
function proximaMusica() {
    indiceAtual++; // Aumenta 1 na posição
    if (indiceAtual >= minhaPlaylist.length) {
        indiceAtual = 0; // Se chegar no fim, volta para a primeira
    }
    tocarMusica(minhaPlaylist[indiceAtual]);
}

// FUNÇÃO MÚSICA ANTERIOR
function anteriorMusica() {
    indiceAtual--; // Diminui 1 na posição
    if (indiceAtual < 0) {
        indiceAtual = minhaPlaylist.length - 1; // Se estiver na primeira, vai para a última
    }
    tocarMusica(minhaPlaylist[indiceAtual]);
}

// =========================================================
// 4. FUNÇÃO PARA REDEFINIR SENHA (NOVA SENHA)
// =========================================================
function recuperarSenha() {
    const emailInformado = prompt("Digite seu e-mail para criar uma nova senha:");
    const emailSalvo = localStorage.getItem('usuarioEmail');

    if (emailInformado === emailSalvo && emailInformado !== null) {
        const novaSenha = prompt("E-mail confirmado! Digite sua NOVA senha:");
        if (novaSenha) {
            localStorage.setItem('usuarioSenha', novaSenha);
            alert("Senha alterada com sucesso!");
        }
    } else {
        alert("E-mail não encontrado!");
    }
}

// =========================================================
// 5. FUNÇÃO PARA SAIR E BOAS-VINDAS (AO CARREGAR A HOME)
// =========================================================
function sair() {
    localStorage.removeItem('estaLogado'); 
    window.location.href = "index.html";   
}

// Este bloco roda assim que qualquer página abre
window.onload = function() {
    // Se estivermos na Home, mostra o nome do usuário
    const campoBoasVindas = document.getElementById('boasVindas');
    const emailSalvo = localStorage.getItem('usuarioEmail');

    if (campoBoasVindas && emailSalvo) {
        // Pega o nome antes do @ e deixa em maiúsculo
        const nome = emailSalvo.split('@')[0].toUpperCase();
        campoBoasVindas.innerText = "OLÁ, " + nome + "! PRONTO PARA O SOM?";
    }
};