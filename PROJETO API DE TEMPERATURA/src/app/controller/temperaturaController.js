const TemperaturaConversao = require("../model/temperaturaConversao");

class TemperaturaController
{
  converterFahrenheitParaCelsius()
  {
    return function (request, response) {
      const valor = Number(request.params.valor);
      if (request.params.valor.trim() === "" || isNaN(valor)) {
        return response.status(400).json({
          erro: "O valor informado deve ser um NÚMERO! Exemplo: 98.6"
        });
      }
      const conversao = new TemperaturaConversao();
      const celsius = conversao.fahrenheitParaCelsius(valor);
      return response.status(200).json({
        fahrenheit: valor,
        celsius: Number(celsius.toFixed(2))
      });
    };
  }

  converterCelsiusParaFahrenheit()
  {
    return function (request, response) {
      const valor = Number(request.params.valor);
      if (request.params.valor.trim() === "" || isNaN(valor)) {
        return response.status(400).json({
          erro: "O valor informado deve ser um NÚMERO! Exemplo: 37"
        });
      }
      const conversao = new TemperaturaConversao();
      const fahrenheit = conversao.celsiusParaFahrenheit(valor);
      return response.status(200).json({
        celsius: valor,
        fahrenheit: Number(fahrenheit.toFixed(2))
      });
    };
  }
}

module.exports = TemperaturaController;
