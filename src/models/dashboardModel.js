var database = require("../database/config");

function buscarNivel(idUsuario, limite_linhas) {

    var instrucaoSql = `SELECT
                        idResultado, lealdade, redencao, ajuda, justica, perdao, nome, nivel, descricao, frase, imagem, momento_grafico
                    FROM vw_resultado_personagem
                    WHERE fkUsuario = ${idUsuario}
                    ORDER BY idResultado DESC LIMIT ${limite_linhas}`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarPontuacao(idUsuario, limite_linhas) {

    var instrucaoSql = `SELECT
                        pontuacao
                    FROM vw_resultado_personagem
                    WHERE fkUsuario = ${idUsuario}
                    ORDER BY idResultado DESC LIMIT ${limite_linhas}`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function buscarMediaGeral() {

    var instrucaoSql = `SELECT
                        mediaGeral
                    FROM vw_kpi_geral`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    buscarNivel,
    buscarPontuacao,
    buscarMediaGeral
};
