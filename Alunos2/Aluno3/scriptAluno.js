const form = document.getElementById("formDocumento");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const arquivo = document.getElementById("arquivo");
const listaDocumentos = document.getElementById("listaDocumentos");

let documentos = JSON.parse(localStorage.getItem("documentos")) || [];

function salvarLocalStorage() {
  localStorage.setItem("documentos", JSON.stringify(documentos));
}

function excluirDocumento(index) {
  documentos.splice(index, 1);
  salvarLocalStorage();
  renderizar();
}

function renderizar() {
  listaDocumentos.innerHTML = "";

  documentos.forEach((doc, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    let conteudoArquivo = "";

    if (doc.tipo.startsWith("image/")) {
      conteudoArquivo = `<img src="${doc.arquivo}" alt="${doc.titulo}">`;
    } else if (doc.tipo === "application/pdf") {
      conteudoArquivo = `<a href="${doc.arquivo}" target="_blank">Ver PDF</a>`;
    }

    card.innerHTML = `
      <h3>${doc.titulo}</h3>
      <p>${doc.descricao}</p>
      ${conteudoArquivo}
      <button onclick="excluirDocumento(${index})">Excluir</button>
    `;

    listaDocumentos.appendChild(card);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const arquivoSelecionado = arquivo.files[0];

  if (!arquivoSelecionado) {
    alert("Selecione um arquivo.");
    return;
  }

  if (titulo.value.trim() === "" || descricao.value.trim() === "") {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const tiposPermitidos = ["application/pdf", "image/png", "image/jpeg", "image/jpg"];

  if (!tiposPermitidos.includes(arquivoSelecionado.type)) {
    alert("Envie apenas PDF ou imagem.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function() {
    const novoDocumento = {
      titulo: titulo.value,
      descricao: descricao.value,
      arquivo: reader.result,
      tipo: arquivoSelecionado.type
    };

    documentos.push(novoDocumento);
    salvarLocalStorage();
    renderizar();
    form.reset();
  };

  reader.readAsDataURL(arquivoSelecionado);
});

renderizar();