// Helpdesk — Chamados de Suporte Técnico
// Dados persistidos em localStorage. Na primeira abertura, carrega chamados de exemplo.

const CHAVE = "helpdesk-suporte-v1";

const chamadosIniciais = [
  {
    id: 1, titulo: "Computador do caixa não liga", solicitante: "Recepção",
    categoria: "Hardware", prioridade: "urgente", status: "aberto",
    descricao: "Ao apertar o botão, o computador não dá sinal nenhum. Já testei outra tomada.",
    criadoEm: "2026-12-05 09:12"
  },
  {
    id: 2, titulo: "Impressora não imprime pela rede", solicitante: "Financeiro",
    categoria: "Impressora", prioridade: "alta", status: "em_atendimento",
    descricao: "A impressora aparece como offline para todos os computadores do setor.",
    criadoEm: "2026-12-05 11:40"
  },
  {
    id: 3, titulo: "Esqueci a senha do e-mail", solicitante: "Ana Lima",
    categoria: "E-mail e contas", prioridade: "media", status: "resolvido",
    descricao: "Preciso redefinir a senha do e-mail corporativo.",
    criadoEm: "2026-12-04 15:03"
  },
  {
    id: 4, titulo: "Wi-Fi cai toda hora no galpão", solicitante: "Logística",
    categoria: "Rede e internet", prioridade: "alta", status: "aberto",
    descricao: "O sinal some várias vezes por dia, principalmente no fundo do galpão.",
    criadoEm: "2026-12-06 08:25"
  },
  {
    id: 5, titulo: "Instalar o pacote Office no notebook novo", solicitante: "Carlos Silva",
    categoria: "Software", prioridade: "baixa", status: "em_atendimento",
    descricao: "Notebook novo chegou sem o Office instalado.",
    criadoEm: "2026-12-06 10:50"
  }
];

let chamados = carregar();

function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo) return JSON.parse(salvo);
  } catch (e) { /* dados corrompidos: recomeça do zero */ }
  return JSON.parse(JSON.stringify(chamadosIniciais));
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(chamados));
}

const ROTULOS_STATUS = {
  aberto: "Aberto",
  em_atendimento: "Em atendimento",
  resolvido: "Resolvido"
};

const ROTULOS_PRIORIDADE = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
  urgente: "Urgente"
};

function renderizarEstatisticas() {
  document.getElementById("totalChamados").textContent = chamados.length;
  document.getElementById("totalAbertos").textContent = chamados.filter(c => c.status === "aberto").length;
  document.getElementById("totalAtendimento").textContent = chamados.filter(c => c.status === "em_atendimento").length;
  document.getElementById("totalResolvidos").textContent = chamados.filter(c => c.status === "resolvido").length;
  document.getElementById("totalUrgentes").textContent =
    chamados.filter(c => c.prioridade === "urgente" && c.status !== "resolvido").length;
}

function proximoStatus(status) {
  if (status === "aberto") return "em_atendimento";
  if (status === "em_atendimento") return "resolvido";
  return "aberto";
}

function rotuloBotao(status) {
  if (status === "aberto") return "Iniciar atendimento";
  if (status === "em_atendimento") return "Marcar como resolvido";
  return "Reabrir chamado";
}

function renderizarLista() {
  const filtroStatus = document.getElementById("filtroStatus").value;
  const filtroCategoria = document.getElementById("filtroCategoria").value;
  const busca = document.getElementById("busca").value.trim().toLowerCase();
  const lista = document.getElementById("listaChamados");
  lista.innerHTML = "";

  const ordemPrioridade = { urgente: 0, alta: 1, media: 2, baixa: 3 };
  const filtrados = chamados
    .filter(c => filtroStatus === "todos" || c.status === filtroStatus)
    .filter(c => filtroCategoria === "todas" || c.categoria === filtroCategoria)
    .filter(c => !busca || `${c.titulo} ${c.solicitante}`.toLowerCase().includes(busca))
    .sort((a, b) => {
      if (a.status === "resolvido" && b.status !== "resolvido") return 1;
      if (a.status !== "resolvido" && b.status === "resolvido") return -1;
      return ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade];
    });

  document.getElementById("semChamados").hidden = filtrados.length > 0;

  for (const c of filtrados) {
    const div = document.createElement("div");
    div.className = `chamado prioridade-${c.prioridade}${c.status === "resolvido" ? " resolvido" : ""}`;
    div.innerHTML = `
      <h3>#${c.id} — ${escapeHtml(c.titulo)}</h3>
      <p class="meta">${escapeHtml(c.solicitante)} · ${c.categoria} · aberto em ${c.criadoEm}</p>
      <p>
        <span class="badge ${c.status}">${ROTULOS_STATUS[c.status]}</span>
        <span class="badge ${c.prioridade}">${ROTULOS_PRIORIDADE[c.prioridade]}</span>
      </p>
      <p class="descricao">${escapeHtml(c.descricao)}</p>
      <div class="acoes">
        <button class="btn pequeno verde" data-acao="avancar" data-id="${c.id}">${rotuloBotao(c.status)}</button>
        <button class="btn pequeno perigo" data-acao="excluir" data-id="${c.id}">Excluir</button>
      </div>`;
    lista.appendChild(div);
  }
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function renderizarTudo() {
  renderizarEstatisticas();
  renderizarLista();
}

document.getElementById("formChamado").addEventListener("submit", e => {
  e.preventDefault();
  const agora = new Date();
  const data = agora.toLocaleDateString("pt-BR") + " " +
    String(agora.getHours()).padStart(2, "0") + ":" +
    String(agora.getMinutes()).padStart(2, "0");
  const proximoId = chamados.length ? Math.max(...chamados.map(c => c.id)) + 1 : 1;

  chamados.push({
    id: proximoId,
    titulo: document.getElementById("titulo").value.trim(),
    solicitante: document.getElementById("solicitante").value.trim(),
    categoria: document.getElementById("categoria").value,
    prioridade: document.getElementById("prioridade").value,
    status: "aberto",
    descricao: document.getElementById("descricao").value.trim(),
    criadoEm: data
  });
  salvar(); renderizarTudo();
  e.target.reset();
  document.getElementById("prioridade").value = "media";
});

document.getElementById("listaChamados").addEventListener("click", e => {
  const id = Number(e.target.dataset.id);
  if (!id) return;
  const chamado = chamados.find(c => c.id === id);
  if (!chamado) return;

  if (e.target.dataset.acao === "avancar") {
    chamado.status = proximoStatus(chamado.status);
    salvar(); renderizarTudo();
  }
  if (e.target.dataset.acao === "excluir") {
    if (confirm(`Excluir o chamado #${id}?`)) {
      chamados = chamados.filter(c => c.id !== id);
      salvar(); renderizarTudo();
    }
  }
});

document.getElementById("filtroStatus").addEventListener("change", renderizarLista);
document.getElementById("filtroCategoria").addEventListener("change", renderizarLista);
document.getElementById("busca").addEventListener("input", renderizarLista);

renderizarTudo();
