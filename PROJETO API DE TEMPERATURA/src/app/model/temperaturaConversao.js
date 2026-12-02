class TemperaturaConversao
{
  fahrenheitParaCelsius(fahrenheit)
  {
    return (fahrenheit - 32) * 5 / 9;
  }

  celsiusParaFahrenheit(celsius)
  {
    return celsius * 9 / 5 + 32;
  }
}

module.exports = TemperaturaConversao;
