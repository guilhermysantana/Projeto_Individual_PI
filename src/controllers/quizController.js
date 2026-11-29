var quizModel = require("../models/quizModel");

function cadastrar(req, res) {
    const idUsuarioServer = req.body.idUsuarioServer;
    const fkPersonagemServer = req.body.fkPersonagemServer;
    const pontuacaoServer = req.body.pontuacaoServer;
    const lealdadeServer = req.body.lealdadeServer;
    const redencaoServer = req.body.redencaoServer;
    const ajudaServer = req.body.ajudaServer;
    const justicaServer = req.body.justicaServer;
    const perdaoServer = req.body.perdaoServer;

    if (idUsuarioServer == undefined) {
        res.status(400).send("Seu id de usuário está undefined!");
    } else if (fkPersonagemServer == undefined) {
        res.status(400).send("Seu personagem está undefined!");
    } else if (pontuacaoServer == undefined) {
        res.status(400).send("Sua pontuação está undefined!");
    } else if (lealdadeServer == undefined || redencaoServer == undefined || ajudaServer == undefined || justicaServer == undefined || perdaoServer == undefined) {
        res.status(400).send("Alguma das áreas de honra está undefined!");
    } else {
        quizModel.cadastrar(idUsuarioServer, fkPersonagemServer, pontuacaoServer, lealdadeServer, redencaoServer, ajudaServer, justicaServer, perdaoServer)
            .then(function (resultado) {
                res.json(resultado);
            }).catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao cadastrar o resultado! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

module.exports = {
    cadastrar
};