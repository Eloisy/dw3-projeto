const mdlPlanoContas = require("../model/mdlPlanoContas");

const getAllPlanoContas = (req, res) =>
  (async () => {
    let registro = await mdlPlanoContas.getAllPlanoContas();
    res.json({ status: "ok", "registro": registro });
  })();

const getPlanoContasByID = (req, res) =>
  (async () => {
    const planoContasID = parseInt(req.body.id); 
    let registro = await mdlPlanoContas.getPlanoContasByID(planoContasID);
    res.json({ status: "ok", "registro": registro });
  })();

const insertPlanoContas = (request, res) =>
  (async () => {
    const planoContasREG = request.body;
    let { msg, linhasAfetadas } = await mdlPlanoContas.insertPlanoContas(planoContasREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

const updatePlanoContas = (request, res) =>
  (async () => {
    const planoContasREG = request.body;
    let { msg, linhasAfetadas } = await mdlPlanoContas.updatePlanoContas(planoContasREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

const deletePlanoContas = (request, res) =>
  (async () => {
    const planoContasREG = request.body;
    let { msg, linhasAfetadas } = await mdlPlanoContas.deletePlanoContas(planoContasREG);
    res.json({ "status": msg, "linhasAfetadas": linhasAfetadas });
  })();

module.exports = {
  getAllPlanoContas,
  getPlanoContasByID,
  insertPlanoContas,
  updatePlanoContas,
  deletePlanoContas
};