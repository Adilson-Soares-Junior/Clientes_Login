const express = require("express");
const router = express.Router();
const { clienteController } = require("../controllers/clienteController");
const { authController} = require("../controllers/authController");


router.post("/clientes/login", authController.clienteLogin);

router.get("/clientes", clienteController.listarClientes);

router.post("/clientes", clienteController.criarCliente);

module.exports = { clienteRoutes: router }
