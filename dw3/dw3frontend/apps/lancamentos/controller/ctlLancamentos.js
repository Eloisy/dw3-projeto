const axios = require("axios");
const moment = require("moment");

const backend_url = process.env.SERVIDOR_DW3Back; 
let userName = "";

const ManutLancamentos = async (req, res) =>
  (async () => {
    userName = req.session.userName;
    const token = req.session.token;
    
    try {
      const resp = await axios.get(backend_url + "/getAllLancamentos", {
        headers: { Authorization: `Bearer ${token}` }
      });

      res.render("lancamentos/view/vwManutLancamentos.njk", {
        title: "Manutenção de Lançamentos", 
        data: resp.data.registro, 
        erro: null,
        userName: userName,
      });

    } catch (error) {
      let remoteMSG = TratarErro(error);
      res.render("lancamentos/view/vwManutLancamentos.njk", {
        title: "Manutenção de Lançamentos",
        data: null,
        erro: remoteMSG,
        userName: userName,
      });
    }
  })();

const InsertLancamentos = async (req, res) =>
  (async () => {
    userName = req.session.userName;
    const token = req.session.token;

    if (req.method == "POST") {
      const regData = req.body;
      try {
        const response = await axios.post(backend_url + "/insertLancamentos", regData, {
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          timeout: 5000,
        });
        res.json(response.data); 

      } catch (error) {
        console.error('Erro ao inserir dados no backend:', error.message);
        res.json({ status: "Error", msg: error.message });
      }
    } 
    else {
      try {
        const planoContas = await axios.get(backend_url + "/getAllPlanoContas", {
          headers: { Authorization: `Bearer ${token}` }
        });

        return res.render("lancamentos/view/vwCrLancamentos.njk", {
          title: "Cadastro de Lançamento",
          data: null,
          erro: null,
          plano_contas: planoContas.data.registro, 
          userName: userName,
        });

      } catch (error) {
        let remoteMSG = TratarErro(error);
        return res.render("lancamentos/view/vwCrLancamentos.njk", {
          title: "Cadastro de Lançamento",
          data: null,
          erro: remoteMSG,
          plano_contas: null,
          userName: userName,
        });
      }
    }
  })();

const ViewLancamentos = async (req, res) =>
  (async () => {
    const userName = req.session.userName;
    const token = req.session.token;
    try {
      const id = req.params.id; 

      const response = await axios.post(
        backend_url + "/getLancamentosByID",
        { id: id }, 
        { headers: { "Content-Type": "application/json", Authorization: "Bearer " + token } }
      );
      
      if (response.data.status == "ok") {
        const planoContas = await axios.get(backend_url + "/getAllPlanoContas", {
          headers: { Authorization: `Bearer ${token}` }
        });

        response.data.registro[0].data_lancamento = moment(response.data.registro[0].data_lancamento).format("YYYY-MM-DD");

        res.render("lancamentos/view/vwFRUDrLancamentos.njk", {
          title: "Visualização de Lançamento",
          data: response.data.registro[0],
          disabled: true, 
          plano_contas: planoContas.data.registro, 
          userName: userName,
        });
      } else {
        console.log("[ctlLancamentos|ViewLancamentos] ID de lançamento não localizado!");
      }

    } catch (erro) {
      res.json({ status: "[ctlLancamentos.js|ViewLancamentos] Lançamento não localizado!" });
      console.log("[ctlLancamentos.js|ViewLancamentos] Try Catch: Erro não identificado", erro);
    }
  })();

const UpdateLancamento = async (req, res) =>
  (async () => {
    const userName = req.session.userName;
    const token = req.session.token;
    try {
      if (req.method == "GET") {
        const id = req.params.id;

        const response = await axios.post(
          backend_url + "/getLancamentosByID",
          { id: id }, 
          { headers: { "Content-Type": "application/json", Authorization: "Bearer " + token } }
        );
        
        if (response.data.status == "ok") {
          const planoContas = await axios.get(backend_url + "/getAllPlanoContas", {
            headers: { Authorization: `Bearer ${token}` }
          });

          response.data.registro[0].data_lancamento = moment(response.data.registro[0].data_lancamento).format("YYYY-MM-DD");

          res.render("lancamentos/view/vwFRUDrLancamentos.njk", {
            title: "Atualização de Lançamento",
            data: response.data.registro[0],
            disabled: false, 
            plano_contas: planoContas.data.registro, 
            userName: userName,
          });
        } else {
          console.log("[ctlLancamentos|UpdateLancamento] Dados não localizados");
        }
      } 
      else {
        const regData = req.body;
        const token = req.session.token;
        try {
          const response = await axios.post(backend_url + "/updateLancamentos", regData, {
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            timeout: 5000,
          });
          res.json(response.data); 

        } catch (error) {
          console.error('[ctlLancamentos.js|UpdateLancamento] Erro ao atualizar dados:', error.message);
          res.json({ status: "Error", msg: error.message });
        }
      }
    } catch (erro) {
      res.json({ status: "[ctlLancamentos.js|UpdateLancamento] Lançamento não localizado!" });
      console.log("[ctlLancamentos.js|UpdateLancamento] Try Catch: Erro não identificado", erro);
    }
  })();

const DeleteLancamento = async (req, res) =>
  (async () => {
    const regData = req.body;
    const token = req.session.token;

    try {
      const response = await axios.post(backend_url + "/deleteLancamentos", regData, {
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        timeout: 5000,
      });
      res.json(response.data); 

    } catch (error) {
      console.error('[ctlLancamentos.js|DeleteLancamento] Erro ao deletar dados:', error.message);
      res.json({ status: "Error", msg: error.message });
    }
  })();

function TratarErro(error) {
  let remoteMSG = "";
  if (!error.response) {
    remoteMSG = error.message;
  } else if (error.code === "ECONNREFUSED") {
    remoteMSG = "Servidor back-end indisponível";
  } else if (error.response && (error.response.status === 401 || error.response.status === 403)) {
    remoteMSG = "Usuário não autenticado ou token expirado";
  } else if (error.response && error.response.status === 404) {
    remoteMSG = "API não encontrada no back-end";
  } else {
    remoteMSG = error.message;
  }
  return remoteMSG;
}

module.exports = {
  ManutLancamentos,
  InsertLancamentos,
  ViewLancamentos,
  UpdateLancamento,
  DeleteLancamento
};