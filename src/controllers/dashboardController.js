var dashboardModel = require("../models/dashboardModel");

function buscarNivel(req, res) {
    var idUsuario = req.params.idUsuario;
    var limite_linhas = 1;

    dashboardModel.buscarNivel(idUsuario, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar o nível de honra.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarPontuacao(req, res) {
    var idUsuario = req.params.idUsuario;
    var limite_linhas = 1;

    dashboardModel.buscarPontuacao(idUsuario, limite_linhas).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhuma pontuação encontrada!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar a pontuação.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarMediaGeral(req, res) {

    dashboardModel.buscarMediaGeral().then(function (resultado) {
        res.status(200).json(resultado[0]);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar a média geral.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
    buscarNivel,
    buscarPontuacao,
    buscarMediaGeral
};
