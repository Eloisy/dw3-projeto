const db = require("../../../database/databaseconfig");

// 1. GetAllXXX: Retorna todos os lançamentos não removidos
const getAllLancamentos = async () => {
  return (
    await db.query(
      `SELECT 
        l.*, 
        pc.descricao as descricao_plano_conta,
        pc.codigo_conta as codigo_plano_conta
       FROM lancamentos l
       JOIN plano_contas pc ON l.id_plano_contas = pc.id
       WHERE l.removido = false 
       ORDER BY l.data_lancamento DESC`
    )
  ).rows;
};

// 2. GetXXXByID: Retorna um lançamento pelo ID
const getLancamentosByID = async (idPar) => {
  return (
    await db.query(
      `SELECT 
        l.*, 
        pc.descricao as descricao_plano_conta,
        pc.codigo_conta as codigo_plano_conta
       FROM lancamentos l
       JOIN plano_contas pc ON l.id_plano_contas = pc.id
       WHERE l.id = $1 AND l.removido = false`,
      [idPar]
    )
  ).rows;
};

// 3. InsertXXX: Insere um novo lançamento
const insertLancamentos = async (lancamentoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      `INSERT INTO lancamentos 
        (id_plano_contas, data_lancamento, valor, historico, removido) 
       VALUES ($1, $2, $3, $4, false) RETURNING id`,
      [
        lancamentoPar.id_plano_contas,
        lancamentoPar.data_lancamento, // Campo data
        lancamentoPar.valor,           // Campo decimal
        lancamentoPar.historico
      ]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlLancamentos.js|insertLancamentos] " + error.detail;
  }
  return { msg, linhasAfetadas };
};

// 4. UpdateXXX: Atualiza um lançamento
const updateLancamentos = async (lancamentoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      `UPDATE lancamentos SET 
        id_plano_contas = $1, 
        data_lancamento = $2, 
        valor = $3, 
        historico = $4 
       WHERE id = $5`,
      [
        lancamentoPar.id_plano_contas,
        lancamentoPar.data_lancamento,
        lancamentoPar.valor,
        lancamentoPar.historico,
        lancamentoPar.id
      ]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlLancamentos.js|updateLancamentos] " + error.message;
  }
  return { msg, linhasAfetadas };
};

// 5. DeleteXXX: Soft delete
const deleteLancamentos = async (lancamentoPar) => {
  let msg = "ok";
  let linhasAfetadas = 0;
  try {
    const resultado = await db.query(
      "UPDATE lancamentos SET removido = true WHERE id = $1",
      [lancamentoPar.id]
    );
    linhasAfetadas = resultado.rowCount;
  } catch (error) {
    msg = "[mdlLancamentos.js|deleteLancamentos] " + error.message;
  }
  return { msg, linhasAfetadas };
};

module.exports = {
  getAllLancamentos,
  getLancamentosByID,
  insertLancamentos,
  updateLancamentos,
  deleteLancamentos,
};