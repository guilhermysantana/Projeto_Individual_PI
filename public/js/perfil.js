
spanNome.innerHTML = sessionStorage.NOME_USUARIO;
spanEmail.innerHTML = sessionStorage.EMAIL_USUARIO;

function obterUltimoResultado(idUsuario) {

    fetch(`/dashboard/nivel/${idUsuario}`, { cache: 'no-store' }).then(function (response) {
        if (response.status == 204) {
            imgPersonagem.src = 'assets/perfil.jpg';
            imgPersonagem.alt = 'Nenhum resultado encontrado';

            nomePersonagem.innerHTML = 'Você ainda não fez o quiz';
            spanNivel.innerHTML = '-';
            spanPontuacao.innerHTML = '-';
            spanData.innerHTML = '-';
        } else if (response.ok) {
            response.json().then(function (resposta) {
                console.log(`Dados recebidos: ${JSON.stringify(resposta)}`);

                const ultimo = resposta[0];

                imgPersonagem.src = ultimo.imagem;
                imgPersonagem.alt = ultimo.nome;
                nomePersonagem.innerHTML = ultimo.nome;
                spanNivel.innerHTML = ultimo.nivel;
                spanData.innerHTML = ultimo.momento_grafico;

                buscarPontuacao(idUsuario);
            });
        } else {
            console.error('Nenhum dado encontrado ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção do último resultado: ${error.message}`);
        });
}

function buscarPontuacao(idUsuario) {

    fetch(`/dashboard/pontuacao/${idUsuario}`, { cache: 'no-store' }).then(function (response) {
        if (response.ok) {
            response.json().then(function (resposta) {
                console.log(`Pontuação recebida: ${JSON.stringify(resposta)}`);

                spanPontuacao.innerHTML = resposta[0].pontuacao;
            });
        } else {
            console.error('Nenhuma pontuação encontrada ou erro na API');
        }
    })
        .catch(function (error) {
            console.error(`Erro na obtenção da pontuação: ${error.message}`);
        });
}

obterUltimoResultado(sessionStorage.ID_USUARIO);
