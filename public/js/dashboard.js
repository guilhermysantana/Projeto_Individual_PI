
Chart.defaults.color = '#b8a98f'
Chart.defaults.borderColor = '#333'

function obterDadosGrafico(idUsuario) {

    fetch(`/dashboard/nivel/${idUsuario}`, { cache: 'no-store' }).then(function (response) {
        if (response.status == 204) {
            mostrarSemResultado();
        } else if (response.ok) {
            response.json().then(function (respostaNivel) {
                console.log(`Dados do nível recebidos: ${JSON.stringify(respostaNivel)}`);

                var ultimo = respostaNivel[0];

                fetch(`/dashboard/pontuacao/${idUsuario}`, { cache: 'no-store' }).then(function (response) {
                    if (response.status == 204) {
                        mostrarSemResultado();
                    } else if (response.ok) {
                        response.json().then(function (respostaPontuacao) {
                            console.log(`Pontuação recebida: ${JSON.stringify(respostaPontuacao)}`);

                            ultimo.pontuacao = respostaPontuacao[0].pontuacao;

                            preencherResumo(ultimo);
                            plotarGraficoIndice(ultimo);
                            plotarGraficoAreas(ultimo);
                        });
                    } else {
                        console.error('Nenhuma pontuação encontrada ou erro na API');
                    }
                })
                    .catch(function (error) {
                        console.error(`Erro na obtenção da pontuação: ${error.message}`);
                    });
            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
        });
}

function obterKpis() {

    fetch(`/dashboard/media-geral`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {
            response.json().then(function (resposta) {
                console.log(`KPI recebido: ${JSON.stringify(resposta)}`);

                if (resposta.mediaGeral != null) {
                    kpiMediaGeral.innerHTML = resposta.mediaGeral;
                }
            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção dos KPIs: ${error.message}`);
        });
}

function mostrarSemResultado() {
    nomePersonagem.innerHTML = 'Sem resultado ainda';
    descPersonagem.innerHTML = 'Faça o quiz de honra para descobrir com qual personagem você mais se parece.';
    fraseFinal.innerHTML = 'Nenhum quiz foi concluído por este usuário.';
    semDadoIndice.style.display = 'block';
    semDadoAreas.style.display = 'block';
}

function preencherResumo(ultimo) {
    imgPersonagem.src = ultimo.imagem;
    imgPersonagem.alt = ultimo.nome;
    nomePersonagem.innerHTML = ultimo.nome;
    descPersonagem.innerHTML = ultimo.descricao;
    fraseFinal.innerHTML = ultimo.frase;
    dataConclusao.innerHTML = 'Última conclusão: ' + ultimo.momento_grafico;

    kpiNivel.innerHTML = ultimo.nivel;
    kpiPontuacao.innerHTML = ultimo.pontuacao;
}

function plotarGraficoIndice(ultimo) {

    const indice = (ultimo.pontuacao / 20 * 100).toFixed(2);

    textoIndice.innerHTML = indice + '%';
    textoNivel.innerHTML = ultimo.nivel.toUpperCase();

    let dados = {
        labels: ['Honra', 'Restante'],
        datasets: [
            {
                data: [indice, 100 - indice],
                backgroundColor: ['#ee0000', '#2a2525'],
                borderWidth: 0
            }]
    };

    const config = {
        type: 'doughnut',
        data: dados,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        }
    };

    new Chart(
        document.getElementById('myChartCanvasIndice'),
        config
    );
}

function plotarGraficoAreas(ultimo) {

    let labels = ['Lealdade', 'Redenção', 'Ajuda', 'Justiça', 'Perdão'];
    let valores = [ultimo.lealdade, ultimo.redencao, ultimo.ajuda, ultimo.justica, ultimo.perdao];

    let legendaHtml = '';

    for (let i = 0; i < labels.length; i++) {
        legendaHtml += `
            <div class="legenda-item">
                <span class="legenda-nome">${labels[i]}</span>
                <span class="legenda-valor">${valores[i]} / 4</span>
            </div>`;
    }

    legenda.innerHTML = legendaHtml;

    let dados = {
        labels: labels,
        datasets: [
            {
                label: 'Pontos',
                data: valores,
                fill: true,
                backgroundColor: 'rgba(238, 0, 0, 0.35)',
                borderColor: 'rgb(238, 0, 0)',
                pointBackgroundColor: 'rgb(238, 0, 0)'
            }]
    };

    const config = {
        type: 'radar',
        data: dados,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                r: {
                    min: 0,
                    max: 4,
                    ticks: { stepSize: 1, backdropColor: 'transparent' },
                    grid: { color: '#333' },
                    angleLines: { color: '#333' },
                    pointLabels: { color: '#f0e0b8' }
                }
            }
        }
    };

    new Chart(
        document.getElementById('myChartCanvasAreas'),
        config
    );
}

function refazerQuiz() {
    window.location.href = 'tela_quiz.html';
}

obterDadosGrafico(sessionStorage.ID_USUARIO)
obterKpis()
