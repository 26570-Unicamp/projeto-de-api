const express = require("express");
const aplicacao = express();
const bodyParser = require("body-parser");

aplicacao.use(bodyParser.urlencoded({ extended: true }));
aplicacao.use(express.json());

const rotasDaTemperatura = require("../app/routes/temperaturaRouters");
rotasDaTemperatura(aplicacao);

module.exports = aplicacao;
