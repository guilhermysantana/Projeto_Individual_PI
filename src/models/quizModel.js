var database = require("../database/config");

function cadastrar(idUsuario, fkPersonagem, pontuacao, lealdade, redencao, ajuda, justica, perdao) {
    var instrucaoSql = `
        INSERT INTO resultado (fkUsuario, fkPersonagem, pontuacao, lealdade, redencao, ajuda, justica, perdao)
        VALUES (${idUsuario}, ${fkPersonagem}, ${pontuacao}, ${lealdade}, ${redencao}, ${ajuda}, ${justica}, ${perdao});
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    cadastrar
};