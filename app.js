const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
const blogsRouter = require("./controllers/blogs");
const config = require("./utils/config");
const logger = require("./utils/logger");

const app = express();
// conexão segura com mongoose
mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    logger.info("Conectado ao MongoDB");
  })
  .catch((error) => {
    logger.error("Erro ao conectar ao MongoDB:", error.message);
  });

app.use(cors());
app.use(express.json());
app.use("/api/blogs", blogsRouter);

module.exports = app;
