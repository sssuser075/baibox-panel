
window.consultarIP = async function () {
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
      throw new Error(dados.message || "Não foi possível consultar esse IP.");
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
};
