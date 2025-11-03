var express = require('express');
var router = express.Router();
var lancamentosApp = require("../apps/lancamentos/controller/ctlLancamentos"); 


function authenticationMiddleware(req, res, next) {
    isLogged = req.session.isLogged;    
  
    if (!isLogged) {      
      res.redirect("/Login");
    }
    next();
}; 
  
/* GET métodos */
router.get('/ManutLancamentos', authenticationMiddleware, lancamentosApp.ManutLancamentos);
router.get('/InsertLancamentos', authenticationMiddleware, lancamentosApp.InsertLancamentos);
router.get('/ViewLancamentos/:id', authenticationMiddleware, lancamentosApp.ViewLancamentos);
router.get('/UpdateLancamentos/:id', authenticationMiddleware, lancamentosApp.UpdateLancamento); // (UpdateLancamento, singular)

/* POST métodos */
router.post('/InsertLancamentos', authenticationMiddleware, lancamentosApp.InsertLancamentos);
router.post('/UpdateLancamentos', authenticationMiddleware, lancamentosApp.UpdateLancamento); // (UpdateLancamento, singular)
router.post('/DeleteLancamentos', authenticationMiddleware, lancamentosApp.DeleteLancamento); // (DeleteLancamento, singular)


module.exports = router;