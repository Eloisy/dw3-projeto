const axios = require("axios");
const { Cookie } = require("express-session");

const backend_url = process.env.SERVIDOR_DW3Back; 
let userName = "";

const ManutPlanoContas = async (req, res) =>
  (async () => {
    userName = req.session.userName;
    const token = req.session.token;

    try {
      const resp = await axios.get(backend_url + "/getAllPlanoContas", {
        headers: { Authorization: "Bearer " + token }, 
      });

      res.render(
        "plano_contas/view/vwPlanoContas.njk", 
        {
          parametros: { title: "Manutenção de Plano de Contas", Usuario: userName },
          data: resp.data.registro, 
          erro: null,
        }
      );
    } catch (error) {
      let remoteMSG = TratarErro(error);
      res.render(
        "plano_contas/view/vwPlanoContas.njk", 
        {
          parametros: { title: "Manutenção de Plano de Contas", Usuario: userName },
          data: null,
          erro: remoteMSG, 
        }
      );
    }
  })();

const InsertPlanoContas = (req, res) =>
  (async () => {
    const token = req.session.token;
    const registro = req.body; 
    try {
      await axios.post(backend_url + "/insertPlanoContas", registro, {
        headers: { Authorization: "Bearer " + token },
      });
      return res.redirect("/plano_contas/ManutPlanoContas");

    } catch (erro) {
      console.log("[ctlPlanoContas.js|InsertPlanoContas] Try Catch: " + erro);
    }
  })();


const DeletePlanoContas = (req, res) =>
  (async () => {
    const token = req.session.token;
    const registro = req.body; 
    try {
      await axios.post(backend_url + "/deletePlanoContas", registro, {
        headers: { Authorization: "Bearer " + token },
      });
      return res.redirect("/plano_contas/ManutPlanoContas");

    } catch (erro) {
      console.log("[ctlPlanoContas.js|DeletePlanoContas] Try Catch: " + erro);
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
  ManutPlanoContas,
  InsertPlanoContas,
  DeletePlanoContas,
};