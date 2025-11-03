const express = require("express");
const routerApp = express.Router();

const appPlanoContas = require("../apps/plano_contas/controller/ctlPlanoContas");
const appLancamentos = require("../apps/lancamentos/controller/ctlLancamentos");
const appLogin = require("../apps/login/controller/ctlLogin"); 

routerApp.use((req, res, next) => {
  next();
});

routerApp.get("/", (req, res) => {
  res.send("Olá mundo!");
});


// Rotas de Plano de Contas 
routerApp.get("/getAllPlanoContas", appLogin.AutenticaJWT, appPlanoContas.getAllPlanoContas);
routerApp.post("/getPlanoContasByID", appLogin.AutenticaJWT, appPlanoContas.getPlanoContasByID);
routerApp.post("/insertPlanoContas", appLogin.AutenticaJWT, appPlanoContas.insertPlanoContas);
routerApp.post("/updatePlanoContas", appLogin.AutenticaJWT, appPlanoContas.updatePlanoContas);
routerApp.post("/deletePlanoContas", appLogin.AutenticaJWT, appPlanoContas.deletePlanoContas);

// Rotas de Lançamentos 
routerApp.get("/getAllLancamentos", appLogin.AutenticaJWT, appLancamentos.getAllLancamentos);
routerApp.post("/getLancamentosByID", appLogin.AutenticaJWT, appLancamentos.getLancamentosByID);
routerApp.post("/insertLancamentos", appLogin.AutenticaJWT, appLancamentos.insertLancamentos);
routerApp.post("/updateLancamentos", appLogin.AutenticaJWT, appLancamentos.updateLancamentos);
routerApp.post("/deleteLancamentos", appLogin.AutenticaJWT, appLancamentos.deleteLancamentos);

// Rota Login 
routerApp.post("/Login", appLogin.Login);
routerApp.post("/Logout", appLogin.Logout);

module.exports = routerApp;