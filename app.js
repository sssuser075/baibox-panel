
window.consultar = async function () {
  const api = document.getElementById("api").value.trim();
  const param = document.getElementById("param").value.trim();
  const termo = document.getElementById("termo").value.trim();
  const status = document.getElementById("status");
  const resultado = document.getElementById("resultado");

  if (!api || !param || !termo) {
    status.textContent = "Preencha todos os campos.";
    return;
  }

  let url;

  try {
    url = new URL(api);

    if (url.protocol !== "https:") {
      throw new Error("A API precisa usar HTTPS.");
    }

    url.searchParams.set(param, termo);
    status.textContent = "Consultando...";
    resultado.textContent = "";

    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    status.textContent = "Consulta concluída!";
    resultado.textContent = JSON.stringify(dados, null, 2);

  } catch (erro) {
    status.textContent = "Erro: " + erro.message;
    resultado.textContent = "";
  }
};
