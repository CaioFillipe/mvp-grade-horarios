const BLOCOS = ["M12", "M34", "M56", "T12", "T34", "T56", "N12", "N34"];
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

let dados = null;

async function carregarDados() {
  const resposta = await fetch("data/matematica.json");
  dados = await resposta.json();

  document.getElementById("titulo").textContent = "Grade de Horários — Departamento de Matemática - Núcleo Graduação" //+ dados.department;
  document.getElementById("semestre").textContent = "Semestre " + dados.semester;

  preencherSelectProfessores();
  aplicarFiltros();
}

function preencherSelectProfessores() {
  const select = document.getElementById("f-professor");
  const professores = [...new Set(dados.entries.map((e) => e.professor))].sort();

  professores.forEach((p) => {
    const opcao = document.createElement("option");
    opcao.value = p;
    opcao.textContent = p;
    select.appendChild(opcao);
  });
}

function aplicarFiltros() {
  const professor = document.getElementById("f-professor").value;
  const dia = document.getElementById("f-dia").value;
  const campus = document.getElementById("f-campus").value;

  const filtrados = dados.entries.filter(
    (e) =>
      (!professor || e.professor === professor) &&
      (!dia || e.weekday === dia) &&
      (!campus || e.campus === campus)
  );

  renderizarResultados(filtrados);
  renderizarGrade(professor);
}

function renderizarResultados(lista) {
  document.getElementById("contador").textContent = lista.length + " aula(s) encontrada(s)";

  const corpo = document.getElementById("corpo-resultados");
  corpo.innerHTML = "";

  lista.forEach((e) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${e.block}</td>
      <td>${e.weekday}</td>
      <td>${e.subject}${e.extra ? '<span class="tag-extra">extra</span>' : ""}</td>
      <td>${e.professor}</td>
      <td>${e.campus}</td>
    `;
    corpo.appendChild(linha);
  });
}

function renderizarGrade(professor) {
  const secao = document.getElementById("grade-secao");

  if (!professor) {
    secao.classList.add("oculto");
    return;
  }
  secao.classList.remove("oculto");

  const tabela = document.getElementById("tabela-grade");

  let html = "<thead><tr><th>Bloco</th>";
  DIAS.forEach((dia) => (html += `<th>${dia}</th>`));
  html += "</tr></thead><tbody>";

  BLOCOS.forEach((bloco) => {
    html += `<tr><td>${bloco}</td>`;
    DIAS.forEach((dia) => {
      const aula = dados.entries.find(
        (e) => e.block === bloco && e.weekday === dia && e.professor === professor
      );
      if (aula) {
        html += `<td class="celula-aula">${aula.subject}</td>`;
      } else {
        html += "<td></td>";
      }
    });
    html += "</tr>";
  });

  html += "</tbody>";
  tabela.innerHTML = html;
}

["f-professor", "f-dia", "f-campus"].forEach((id) =>
  document.getElementById(id).addEventListener("change", aplicarFiltros)
);

carregarDados();
