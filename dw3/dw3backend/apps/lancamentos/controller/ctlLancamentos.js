const mdlLancamentos = require("../model/mdlLancamentos");

const getAllLancamentos = (req, res) =>
  (async () => {
    let registro = await mdlLancamentos.getAllLancamentos();
    
    for (let i = 0; i < registro.length; i++) {
      const row = registro[i];
      if (row.data_lancamento) {
        row.data_lancamento = row.data_lancamento.toISOString().split('T')[0];
      }
    }
    
    res.json({ status: "ok", "registro": registro });
  })();

const getLancamentosByID = (req, res) =>
  (async () => {
    const lancamentoID = parseInt(req.body.id); 
    let registro = await mdlLancamentos.getLancamentosByID(lancamentoID);
    
    for (let i = 0; i < registro.length; i++) {
      const row = registro[i];
      if (row.data_lancamento) {
        row.data_lancamento = row.data_lancamento.toISOString().split('T')[0];
      }
    }

    res.json({ status: "ok", "registro": registro });
  })();

const insertLancamentos = (request, res) =>
  (async () => {
    const lancamentoREG = request.body;
    let { msg, linhasAfetadas } = await mdlLancamentos.insertLancamentos(lancamentoREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

const updateLancamentos = (request, res) =>
  (async () => {
    const lancamentoREG = request.body;
    let { msg, linhasAfetadas } = await mdlLancamentos.updateLancamentos(lancamentoREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

const deleteLancamentos = (request, res) =>
  (async () => {
    const lancamentoREG = request.body;
    let { msg, linhasAfetadas } = await mdlLancamentos.deleteLancamentos(lancamentoREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

module.exports = {
  getAllLancamentos,
  getLancamentosByID,
  insertLancamentos,
  updateLancamentos,
  deleteLancamentos
};