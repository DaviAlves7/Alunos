const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");
const botaoLimpar = document.getElementById("limpar");

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

function salvarLocalStorage() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

function renderizar() {
  lista.innerHTML = "";

  alunos.forEach(aluno => {
    const div = document.createElement("div");
    div.classList.add("aluno");

    div.innerHTML = `
      <p><strong>Nome:</strong> ${aluno.nome}</p>
      <p><strong>Matrícula:</strong> ${aluno.matricula}</p>
      <img src="${aluno.foto}" />
    `;

    lista.appendChild(div);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const matricula = document.getElementById("matricula").value;
  const arquivo = document.getElementById("foto").files[0];

  if (!nome || !matricula || !arquivo) {
    alert("Preencha todos os campos!");
    return;
  }


  const jaExiste = alunos.some(a => a.matricula === matricula);

  if (jaExiste) {
    alert("Matrícula já cadastrada!");
    return;  
  }




  const reader = new FileReader();


  reader.onload = function() {
    const novoAluno = {
      nome,
      matricula,
      foto: reader.result
    };

    alunos.push(novoAluno);
    salvarLocalStorage();
    renderizar();
    form.reset();

    alert("Aluno cadastrado com sucesso!")
  };

  reader.readAsDataURL(arquivo);
});

botaoLimpar.addEventListener("click", function() {
    if (confirm("Tem certeza que deseja apagar tudo?")) {
      alunos = [];
      salvarLocalStorage();
      renderizar();

      form.reset();

      alert("Todos os registros foram apagados."); 
    }
  });