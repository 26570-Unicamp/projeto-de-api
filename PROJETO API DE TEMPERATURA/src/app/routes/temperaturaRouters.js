const TemperaturaController = require("../controller/temperaturaController");
const obj_TemperaturaController = new TemperaturaController();

module.exports = (aplicacao) => {
    aplicacao.use((request, response, next) => {
        response.header("Access-Control-Allow-Origin", "*");
        next();
    });

    

    aplicacao.get("/Temperatura/fahrenheit-para-celsius/:valor",
        obj_TemperaturaController.converterFahrenheitParaCelsius());

    aplicacao.get("/Temperatura/celsius-para-fahrenheit/:valor",
        obj_TemperaturaController.converterCelsiusParaFahrenheit());
};
