var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");

router.get("/nivel/:idUsuario", function (req, res) {
    dashboardController.buscarNivel(req, res);
});

router.get("/pontuacao/:idUsuario", function (req, res) {
    dashboardController.buscarPontuacao(req, res);
});

router.get("/media-geral", function (req, res) {
    dashboardController.buscarMediaGeral(req, res);
});

module.exports = router;
