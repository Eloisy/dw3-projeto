var express = require('express');
var router = express.Router();
var planoContasApp = require("../apps/plano_contas/controller/ctlPlanoContas"); 


function authenticationMiddleware(req, res, next) {
    isLogged = req.session.isLogged;    
  
    if (!isLogged) {      
      res.redirect("/Login");
    }
    next();
}; 
  
/* GET métodos */
router.get('/ManutPlanoContas', authenticationMiddleware, planoContasApp.ManutPlanoContas);

/* POST métodos */
router.post('/InsertPlanoContas', authenticationMiddleware, planoContasApp.InsertPlanoContas);
router.post('/DeletePlanoContas', authenticationMiddleware, planoContasApp.DeletePlanoContas); 


module.exports = router;