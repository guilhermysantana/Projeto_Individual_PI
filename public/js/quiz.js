const listaDeQuestoes = [

    {
        pergunta: "Dutch planeja um golpe arriscado e você acha que vai dar errado. O que você faz?",
        area: "lealdade",
        alternativaA: "Cumpro a ordem sem dizer nada.",
        alternativaB: "Falo o que penso, mas fico com o grupo.",
        alternativaC: "Saio da gangue antes que dê problema.",
        pontosA: 1,
        pontosB: 2,
        pontosC: 0
    },

    {
        pergunta: "Um companheiro da gangue foi capturado pela lei. Qual é a sua atitude?",
        area: "lealdade",
        alternativaA: "Deixo para lá, cada um responde por si.",
        alternativaB: "Arrisco a vida para resgatá-lo.",
        alternativaC: "Resgato só se houver pouco risco.",
        pontosA: 0,
        pontosB: 2,
        pontosC: 1
    },

    {
        pergunta: "Você descobre que fez mal a uma família no passado. O que você faz?",
        area: "redencao",
        alternativaA: "Finjo que não é comigo.",
        alternativaB: "Deixo algum dinheiro, sem me expor.",
        alternativaC: "Peço desculpas e tento reparar o dano.",
        pontosA: 0,
        pontosB: 1,
        pontosC: 2
    },

    {
        pergunta: "Um jovem da gangue quer abandonar a vida de crimes. Como você reage?",
        area: "redencao",
        alternativaA: "Digo que ninguém foge do passado.",
        alternativaB: "Não me meto, a escolha é dele.",
        alternativaC: "Ajudo ele a ir embora em segurança.",
        pontosA: 0,
        pontosB: 1,
        pontosC: 2
    },

    {
        pergunta: "Um viajante ferido pede ajuda na estrada e você está com pressa. O que faz?",
        area: "ajuda",
        alternativaA: "Paro, cuido dele e levo até a cidade.",
        alternativaB: "Deixo comida e água e continuo.",
        alternativaC: "Sigo meu caminho.",
        pontosA: 2,
        pontosB: 1,
        pontosC: 0
    },

    {
        pergunta: "Uma viúva está prestes a perder a fazenda por causa de dívidas. Qual é a sua atitude?",
        area: "ajuda",
        alternativaA: "Aconselho que procure o xerife.",
        alternativaB: "Não é problema meu.",
        alternativaC: "Ajudo a quitar a dívida.",
        pontosA: 1,
        pontosB: 0,
        pontosC: 2
    },

    {
        pergunta: "Você vê um xerife corrupto cobrando propina dos moradores. O que você faz?",
        area: "justica",
        alternativaA: "Aviso os moradores para se protegerem.",
        alternativaB: "Finjo que não vi.",
        alternativaC: "Enfrento ele para proteger os moradores.",
        pontosA: 1,
        pontosB: 0,
        pontosC: 2
    },

    {
        pergunta: "Você encontra uma carteira cheia de dinheiro caída na rua. O que faz?",
        area: "justica",
        alternativaA: "Fico com tudo.",
        alternativaB: "Fico com metade e devolvo o resto.",
        alternativaC: "Devolvo ao dono, sem pedir nada.",
        pontosA: 0,
        pontosB: 1,
        pontosC: 2
    },

    {
        pergunta: "Um antigo inimigo implora por piedade depois de perder uma briga. Como você age?",
        area: "perdao",
        alternativaA: "Acabo com ele, sem dó.",
        alternativaB: "Deixo ele ir, mas aviso que não terá outra chance.",
        alternativaC: "Mostro misericórdia e deixo ele ir.",
        pontosA: 0,
        pontosB: 1,
        pontosC: 2
    },

    {
        pergunta: "Um amigo traiu a sua confiança, mas diz estar arrependido. O que você faz?",
        area: "perdao",
        alternativaA: "Perdoo, mas passo a vigiá-lo.",
        alternativaB: "Rompo a amizade para sempre.",
        alternativaC: "Ouço ele e dou uma segunda chance.",
        pontosA: 1,
        pontosB: 0,
        pontosC: 2
    }

]


// Variáveis de controle do quiz
let numeroDaQuestaoAtual = 0;
let pontuacaoFinal = 0;

let lealdade = 0;
let redencao = 0;
let ajuda = 0;
let justica = 0;
let perdao = 0;

let quantidadeDeQuestoes = listaDeQuestoes.length;


// Esconder as telas do jogo ao carregar a página
function onloadEsconder() {
    document.getElementById("jogo").style.display = "none";
    document.getElementById("pontuacao").style.display = "none";
}


// Iniciar o quiz
function iniciarQuiz() {
    document.getElementById("telaInicio").style.display = "none";
    document.getElementById("jogo").style.display = "block";

    document.getElementById("qtdQuestoes").innerHTML = quantidadeDeQuestoes;

    preencherHTMLcomQuestaoAtual(0);
}


// Preencher a tela com a questão atual
function preencherHTMLcomQuestaoAtual(index) {
    const questaoAtual = listaDeQuestoes[index];

    numeroDaQuestaoAtual = index;

    document.getElementById("spanNumeroDaQuestaoAtual").innerHTML = Number(index) + 1;

    document.getElementById("spanQuestaoExibida").innerHTML = questaoAtual.pergunta;

    document.getElementById("labelOpcaoUm").innerHTML = questaoAtual.alternativaA;
    document.getElementById("labelOpcaoDois").innerHTML = questaoAtual.alternativaB;
    document.getElementById("labelOpcaoTres").innerHTML = questaoAtual.alternativaC;

    if (index == quantidadeDeQuestoes - 1) {
        document.getElementById("btnSubmeter").innerHTML = "Ver resultado";
    } else {
        document.getElementById("btnSubmeter").innerHTML = "Confirmar resposta";
    }
}


// Verificar se o usuário selecionou uma alternativa
function submeter() {
    const options = document.getElementsByName("option");

    let hasChecked = false;

    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            hasChecked = true;
            break;
        }
    }

    if (hasChecked == false) {
        alert("Não há alternativas escolhidas. Escolha uma opção.");
    } else {
        checarResposta();
        avancar();
    }
}


// Avançar para a próxima questão ou finalizar o quiz
function avancar() {
    desmarcarRadioButtons();

    if (numeroDaQuestaoAtual < quantidadeDeQuestoes) {
        preencherHTMLcomQuestaoAtual(numeroDaQuestaoAtual);
    } else {
        finalizarJogo();
    }
}


// Verificar a pontuação da resposta escolhida
function checarResposta() {
    const questaoAtual = listaDeQuestoes[numeroDaQuestaoAtual];
    const options = document.getElementsByName("option");

    let pontos = 0;

    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {

            if (options[i].value == "alternativaA") {
                pontos = questaoAtual.pontosA;
            } else if (options[i].value == "alternativaB") {
                pontos = questaoAtual.pontosB;
            } else if (options[i].value == "alternativaC") {
                pontos = questaoAtual.pontosC;
            }

            break;
        }
    }

    pontuacaoFinal += pontos;

    if (questaoAtual.area == "lealdade") {
        lealdade += pontos;
    } else if (questaoAtual.area == "redencao") {
        redencao += pontos;
    } else if (questaoAtual.area == "ajuda") {
        ajuda += pontos;
    } else if (questaoAtual.area == "justica") {
        justica += pontos;
    } else if (questaoAtual.area == "perdao") {
        perdao += pontos;
    }

    numeroDaQuestaoAtual++;
}


// Desmarcar todas as alternativas
function desmarcarRadioButtons() {
    const options = document.getElementsByName("option");

    for (let i = 0; i < options.length; i++) {
        options[i].checked = false;
    }
}


// Reiniciar o quiz
function tentarNovamente() {
    window.location.reload();
}


// Ir para a dashboard
function verDashboard() {
    window.location.href = "tela_dashboard.html";
}


// Finalizar o quiz e apresentar o resultado
function finalizarJogo() {

    let idPersonagem = 0;
    let nivel = null;
    let personagem = null;
    let imagem = null;
    let descricao = null;

    if (pontuacaoFinal >= 18) {
        idPersonagem = 1;
        nivel = "Honra Máxima";
        personagem = "Charles Smith";
        imagem = "assets/Charles Smith.jpg";
        descricao = "Calmo, justo e de bússola moral firme, como Charles. Você faz o certo mesmo quando ninguém está olhando.";

    } else if (pontuacaoFinal >= 14) {
        idPersonagem = 2;
        nivel = "Honra Alta";
        personagem = "Arthur Morgan";
        imagem = "assets/Arthur Morgan.jpg";
        descricao = "Você se aproxima do lado honrado de Arthur: leal, disposto a ajudar e capaz de questionar as próprias escolhas.";

    } else if (pontuacaoFinal >= 9) {
        idPersonagem = 3;
        nivel = "Honra Média";
        personagem = "John Marston";
        imagem = "assets/John Marston.jpg";
        descricao = "Como John, você já errou, mas tenta equilibrar o que é certo com o que é necessário para proteger quem ama.";

    } else if (pontuacaoFinal >= 5) {
        idPersonagem = 4;
        nivel = "Honra Baixa";
        personagem = "Dutch van der Linde";
        imagem = "assets/Dutch van der Linde.jpg";
        descricao = "Como Dutch, você acredita nos seus ideais, mas está disposto a dobrar as regras para alcançá-los.";

    } else {
        idPersonagem = 5;
        nivel = "Outlaw / Fora da Lei";
        personagem = "Micah Bell";
        imagem = "assets/Micah Bell.jpg";
        descricao = "Suas respostas lembram o individualismo de Micah: você prioriza o próprio interesse e aceita medidas duras para conseguir o que quer.";
    }

    // Exibir a tela de resultado
    document.getElementById("jogo").style.display = "none";
    document.getElementById("pontuacao").style.display = "block";

    document.getElementById("imgPersonagem").src = imagem;
    document.getElementById("imgPersonagem").alt = personagem;

    document.getElementById("nomePersonagem").innerHTML = personagem;
    document.getElementById("msgFinal").innerHTML = descricao;
    document.getElementById("spanNivel").innerHTML = nivel;
    document.getElementById("spanPontuacaoFinal").innerHTML = pontuacaoFinal;


    // Enviar o resultado para a API
    fetch("/quiz/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            idUsuarioServer: sessionStorage.ID_USUARIO,
            fkPersonagemServer: idPersonagem,
            pontuacaoServer: pontuacaoFinal,
            lealdadeServer: lealdade,
            redencaoServer: redencao,
            ajudaServer: ajuda,
            justicaServer: justica,
            perdaoServer: perdao
        })
    }).then(function (resposta) {
        console.log("resposta: ", resposta);

        if (resposta.ok) {
            console.log("Resultado salvo com sucesso!");
        } else {
            throw "Houve um erro ao tentar salvar o resultado!";
        }

    }).catch(function (erro) {
        console.log(`#ERRO: ${erro}`);
    });
}
