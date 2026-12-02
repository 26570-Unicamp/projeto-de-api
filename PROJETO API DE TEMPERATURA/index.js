const aplicacao = require("./src/config/express");

aplicacao.listen(8081, () => {
   console.log("API TEMPERATURA rodando na porta 8081");
});