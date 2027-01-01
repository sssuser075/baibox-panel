
function mostrarFerramenta(id) {
  document.querySelectorAll(".ferramenta").forEach(function (ferramenta) {
    ferramenta.hidden = true;
  });

  const selecionada = document.getElementById(id);

  if (selecionada) {
    selecionada.hidden = false;
  }
}

async function consultarIP() {
  const ip = document.getElementById("ip").value.trim();
  const status = document.getElementById("status");
  const resultado = document.getElementById("resultado");

  resultado.textContent = "";

  if (!ip) {
    status.textContent = "Digite um endereço IP.";
    return;
  }

  status.textContent = "Consultando informações públicas...";

  try {
    const resposta = await fetch(
      "https://ipwho.is/" + encodeURIComponent(ip)
    );

    const dados = await resposta.json();

    if (!resposta.ok || dados.success === false) {
      throw new Error(dados.message || "Falha na consulta.");
    }

    resultado.textContent = JSON.stringify({
      IP: dados.ip,
      País: dados.country,
      Região: dados.region,
      Cidade: dados.city,
      Provedor: dados.connection?.isp,
      Organização: dados.connection?.org,
      Fuso_horário: dados.timezone?.id
    }, null, 2);

    status.textContent = "Consulta concluída!";

  } catch (erro) {
    status.textContent = "Erro: " + erro.message;
  }
}

function consultarEmail() {
  document.getElementById("emailResultado").textContent =
    "Análise de e-mail: módulo em preparação. Nenhum dado foi enviado.";
}

function consultarDominio() {
  document.getElementById("domainResultado").textContent =
    "Consulta de domínio: módulo em preparação.";
}

function consultarOSINT() {
  document.getElementById("osintResultado").textContent =
    "Pesquisa OSINT: use fontes públicas e informações autorizadas.";
}

function consultarLeaks() {
  document.getElementById("leaksResultado").textContent =
    "Verificação de vazamentos exige integração com um serviço autorizado.";
}
