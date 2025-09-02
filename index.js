const mongoose = require("mongoose");
const app = require("./app");
const config = require("./utils/config");
const logger = require("./utils/logger");

console.log("Entrou no index.js");

mongoose.set("strictQuery", false);

mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    logger.info("Conectado ao MongoDB");
    app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`);
    });
  })
  .catch((error) => {
    logger.error("Erro ao conectar ao MongoDB:", error.message);
  });
