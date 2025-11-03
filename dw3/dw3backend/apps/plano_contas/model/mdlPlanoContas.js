const db = require("../../../database/databaseconfig");

// Funções GetAll e GetByID
const getAllPlanoContas = async () => {
  return (
    await db.query("SELECT * FROM plano_contas WHERE removido = false ORDER BY id ASC")
  ).rows;
};

const getPlanoContasByID = async (idPar) => {
  return (
    await db.query("SELECT * FROM plano_contas WHERE id = $1 AND removido = false", [idPar])
  ).rows;
};

// Funções Insert, Update e Delete que retornam 
const insertPlanoContas = async (planoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      "INSERT INTO plano_contas (codigo_conta, descricao, removido) VALUES ($1, $2, false) RETURNING id",
      [planoPar.codigo_conta, planoPar.descricao]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlPlanoContas.js|insertPlanoContas] " + error.detail;
  }
  return { msg, linhasAfetadas };
};

const updatePlanoContas = async (planoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      "UPDATE plano_contas SET codigo_conta = $1, descricao = $2 WHERE id = $3",
      [planoPar.codigo_conta, planoPar.descricao, planoPar.id]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlPlanoContas.js|updatePlanoContas] " + error.message;
  }
  return { msg, linhasAfetadas };
};

// O controller passa o objeto 'planoContasREG' (que tem o 'id' dentro)
const deletePlanoContas = async (planoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      "UPDATE plano_contas SET removido = true WHERE id = $1",
      [planoPar.id]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlPlanoContas.js|deletePlanoContas] " + error.message;
  }
  return { msg, linhasAfetadas };
};

module.exports = {
  getAllPlanoContas,
  getPlanoContasByID,
  insertPlanoContas,
  updatePlanoContas,
  deletePlanoContas,
};