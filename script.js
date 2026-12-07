"use strict";

/* ============================================================
   Dashboard de Controle de Estoque
   HTML/CSS/JavaScript puros — persistência em localStorage.
   ============================================================ */

var CHAVE_STORAGE = "dashboard-estoque-produtos-v1";

/* ---------- Dados de exemplo (primeira abertura) ---------- */
var PRODUTOS_EXEMPLO = [
  { nome: "Teclado mecânico ABNT2",        sku: "TEC-001", categoria: "Periféricos",   quantidade: 42,  minimo: 10, preco: 249.90 },
  { nome: "Mouse sem fio ergonômico",      sku: "MOU-002", categoria: "Periféricos",   quantidade: 8,   minimo: 15, preco: 119.90 },
  { nome: "Monitor LED 24\" Full HD",      sku: "MON-003", categoria: "Monitores",     quantidade: 17,  minimo: 5,  preco: 899.00 },
  { nome: "Monitor LED 27\" QHD",          sku: "MON-004", categoria: "Monitores",     quantidade: 4,   minimo: 5,  preco: 1599.00 },
  { nome: "SSD NVMe 1TB",                  sku: "SSD-005", categoria: "Armazenamento", quantidade: 35,  minimo: 10, preco: 429.90 },
  { nome: "HD externo 2TB USB 3.0",        sku: "HDE-006", categoria: "Armazenamento", quantidade: 12,  minimo: 8,  preco: 379.90 },
  { nome: "Headset com microfone",         sku: "HDS-007", categoria: "Áudio",         quantidade: 3,   minimo: 10, preco: 199.90 },
  { nome: "Roteador Wi-Fi 6 dual band",    sku: "ROT-008", categoria: "Rede",          quantidade: 21,  minimo: 6,  preco: 349.90 },
  { nome: "Cabo HDMI 2.1 — 2 m",           sku: "CAB-009", categoria: "Acessórios",    quantidade: 60,  minimo: 20, preco: 39.90 },
  { nome: "Suporte articulado p/ monitor", sku: "SUP-010", categoria: "Acessórios",    quantidade: 9,   minimo: 10, preco: 149.90 }
];

/* ---------- Estado ---------- */
var produtos = carregarProdutos();

/* ---------- Persistência ---------- */
function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function salvarProdutos() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(produtos));
}

function carregarProdutos() {
  try {
    var bruto = localStorage.getItem(CHAVE_STORAGE);
    if (bruto) {
      var lista = JSON.parse(bruto);
      if (Array.isArray(lista)) return lista;
    }
  } catch (e) {
    /* localStorage indisponível ou JSON inválido: cai para os exemplos */
  }
  var exemplos = PRODUTOS_EXEMPLO.map(function (p) {
    return {
      id: gerarId(),
      nome: p.nome,
      sku: p.sku,
      categoria: p.categoria,
      quantidade: p.quantidade,
      minimo: p.minimo,
      preco: p.preco
    };
  });
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(exemplos));
  } catch (e) { /* sem persistência, segue só em memória */ }
  return exemplos;
}

/* ---------- Utilidades ---------- */
var formatoMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

function formatarMoeda(valor) {
  return formatoMoeda.format(valor);
}

function estaEmAlerta(produto) {
  return produto.quantidade <= produto.minimo;
}

function escaparHTML(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- Referências ao DOM ---------- */
var form = document.getElementById("form-produto");
var formTitulo = document.getElementById("form-titulo");
var formErro = document.getElementById("form-erro");
var btnSalvar = document.getElementById("btn-salvar");
var btnCancelar = document.getElementById("btn-cancelar");
var campoId = document.getElementById("campo-id");
var campoNome = document.getElementById("campo-nome");
var campoSku = document.getElementById("campo-sku");
var campoCategoria = document.getElementById("campo-categoria");
var campoQuantidade = document.getElementById("campo-quantidade");
var campoMinimo = document.getElementById("campo-minimo");
var campoPreco = document.getElementById("campo-preco");
var campoBusca = document.getElementById("campo-busca");
var filtroCategoria = document.getElementById("filtro-categoria");
var tabelaCorpo = document.getElementById("tabela-corpo");
var listaVazia = document.getElementById("lista-vazia");
var alertaBox = document.getElementById("alerta-box");
var alertaTexto = document.getElementById("alerta-texto");
var grafico = document.getElementById("grafico");

/* ---------- Renderização ---------- */
function produtosFiltrados() {
  var termo = campoBusca.value.trim().toLowerCase();
  var categoria = filtroCategoria.value;
  return produtos.filter(function (p) {
    var bateCategoria = !categoria || p.categoria === categoria;
    var bateBusca =
      !termo ||
      p.nome.toLowerCase().indexOf(termo) !== -1 ||
      p.sku.toLowerCase().indexOf(termo) !== -1;
    return bateCategoria && bateBusca;
  });
}

function renderizar() {
  renderizarIndicadores();
  renderizarAlerta();
  renderizarTabela();
  renderizarGrafico();
}

function renderizarIndicadores() {
  var totalItens = produtos.reduce(function (soma, p) { return soma + p.quantidade; }, 0);
  var valorTotal = produtos.reduce(function (soma, p) { return soma + p.quantidade * p.preco; }, 0);
  var totalAlertas = produtos.filter(estaEmAlerta).length;

  document.getElementById("ind-produtos").textContent = produtos.length;
  document.getElementById("ind-itens").textContent =
    totalItens + (totalItens === 1 ? " item no total" : " itens no total");
  document.getElementById("ind-valor").textContent = formatarMoeda(valorTotal);
  document.getElementById("ind-alertas").textContent = totalAlertas;
}

function renderizarAlerta() {
  var emAlerta = produtos.filter(estaEmAlerta);
  if (emAlerta.length === 0) {
    alertaBox.classList.add("hidden");
    alertaTexto.textContent = "";
    return;
  }
  var nomes = emAlerta.map(function (p) {
    return p.nome + " (" + p.quantidade + " un.)";
  });
  alertaTexto.textContent =
    emAlerta.length +
    (emAlerta.length === 1 ? " produto precisa" : " produtos precisam") +
    " de reposição: " + nomes.join(", ") + ".";
  alertaBox.classList.remove("hidden");
}

function renderizarTabela() {
  var lista = produtosFiltrados();
  tabelaCorpo.innerHTML = "";

  lista.forEach(function (p) {
    var alerta = estaEmAlerta(p);
    var tr = document.createElement("tr");
    if (alerta) tr.className = "linha-alerta";

    tr.innerHTML =
      "<td>" + escaparHTML(p.nome) + "</td>" +
      "<td>" + escaparHTML(p.sku) + "</td>" +
      "<td>" + escaparHTML(p.categoria) + "</td>" +
      "<td>" + p.quantidade + "</td>" +
      "<td>" + p.minimo + "</td>" +
      "<td>" + formatarMoeda(p.preco) + "</td>" +
      "<td>" + formatarMoeda(p.quantidade * p.preco) + "</td>" +
      "<td>" +
        (alerta
          ? '<span class="badge badge-baixo">Estoque baixo</span>'
          : '<span class="badge badge-ok">OK</span>') +
      "</td>";

    var tdAcoes = document.createElement("td");
    tdAcoes.className = "acoes";

    var btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "btn btn-small btn-edit";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", function () { iniciarEdicao(p.id); });

    var btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn btn-small btn-delete";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", function () { excluirProduto(p.id); });

    tdAcoes.appendChild(btnEditar);
    tdAcoes.appendChild(btnExcluir);
    tr.appendChild(tdAcoes);
    tabelaCorpo.appendChild(tr);
  });

  listaVazia.classList.toggle("hidden", lista.length > 0);
}

function renderizarGrafico() {
  var totais = {};
  produtos.forEach(function (p) {
    totais[p.categoria] = (totais[p.categoria] || 0) + p.quantidade;
  });

  var categorias = Object.keys(totais).sort();
  grafico.innerHTML = "";

  if (categorias.length === 0) {
    var vazio = document.createElement("p");
    vazio.className = "grafico-vazio";
    vazio.textContent = "Sem dados para exibir.";
    grafico.appendChild(vazio);
    return;
  }

  var maximo = Math.max.apply(null, categorias.map(function (c) { return totais[c]; }));

  categorias.forEach(function (categoria) {
    var valor = totais[categoria];
    var percentual = maximo > 0 ? Math.round((valor / maximo) * 100) : 0;

    var linha = document.createElement("div");
    linha.className = "grafico-linha";

    var rotulo = document.createElement("span");
    rotulo.className = "grafico-rotulo";
    rotulo.textContent = categoria;

    var trilha = document.createElement("div");
    trilha.className = "grafico-trilha";
    var barra = document.createElement("div");
    barra.className = "grafico-barra";
    barra.style.width = percentual + "%";
    barra.title = categoria + ": " + valor + " itens";
    trilha.appendChild(barra);

    var numero = document.createElement("span");
    numero.className = "grafico-valor";
    numero.textContent = valor;

    linha.appendChild(rotulo);
    linha.appendChild(trilha);
    linha.appendChild(numero);
    grafico.appendChild(linha);
  });
}

/* ---------- CRUD ---------- */
function mostrarErro(mensagem) {
  formErro.textContent = mensagem;
  formErro.classList.remove("hidden");
}

function limparFormulario() {
  form.reset();
  campoId.value = "";
  formErro.classList.add("hidden");
  formTitulo.textContent = "Adicionar produto";
  btnSalvar.textContent = "Adicionar produto";
  btnCancelar.classList.add("hidden");
}

function salvarProduto(evento) {
  evento.preventDefault();

  var nome = campoNome.value.trim();
  var sku = campoSku.value.trim();
  var categoria = campoCategoria.value;
  var quantidade = Number(campoQuantidade.value);
  var minimo = Number(campoMinimo.value);
  var preco = Number(campoPreco.value);
  var idEdicao = campoId.value;

  if (!nome || !sku || !categoria) {
    mostrarErro("Preencha nome, SKU e categoria.");
    return;
  }
  if (campoQuantidade.value === "" || isNaN(quantidade) || quantidade < 0 || !Number.isInteger(quantidade)) {
    mostrarErro("A quantidade deve ser um número inteiro maior ou igual a zero.");
    return;
  }
  if (campoMinimo.value === "" || isNaN(minimo) || minimo < 0 || !Number.isInteger(minimo)) {
    mostrarErro("O estoque mínimo deve ser um número inteiro maior ou igual a zero.");
    return;
  }
  if (campoPreco.value === "" || isNaN(preco) || preco < 0) {
    mostrarErro("O preço deve ser um número maior ou igual a zero.");
    return;
  }
  var skuDuplicado = produtos.some(function (p) {
    return p.sku.toLowerCase() === sku.toLowerCase() && p.id !== idEdicao;
  });
  if (skuDuplicado) {
    mostrarErro("Já existe um produto cadastrado com o SKU \"" + sku + "\".");
    return;
  }

  if (idEdicao) {
    produtos = produtos.map(function (p) {
      if (p.id !== idEdicao) return p;
      return {
        id: p.id,
        nome: nome,
        sku: sku,
        categoria: categoria,
        quantidade: quantidade,
        minimo: minimo,
        preco: preco
      };
    });
  } else {
    produtos.push({
      id: gerarId(),
      nome: nome,
      sku: sku,
      categoria: categoria,
      quantidade: quantidade,
      minimo: minimo,
      preco: preco
    });
  }

  salvarProdutos();
  limparFormulario();
  renderizar();
}

function iniciarEdicao(id) {
  var produto = produtos.find(function (p) { return p.id === id; });
  if (!produto) return;

  campoId.value = produto.id;
  campoNome.value = produto.nome;
  campoSku.value = produto.sku;
  campoCategoria.value = produto.categoria;
  campoQuantidade.value = produto.quantidade;
  campoMinimo.value = produto.minimo;
  campoPreco.value = produto.preco;

  formErro.classList.add("hidden");
  formTitulo.textContent = "Editar produto";
  btnSalvar.textContent = "Salvar alterações";
  btnCancelar.classList.remove("hidden");
  campoNome.focus();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function excluirProduto(id) {
  var produto = produtos.find(function (p) { return p.id === id; });
  if (!produto) return;
  var confirmado = window.confirm(
    "Excluir o produto \"" + produto.nome + "\" (SKU " + produto.sku + ")?\nEssa ação não pode ser desfeita."
  );
  if (!confirmado) return;

  produtos = produtos.filter(function (p) { return p.id !== id; });
  if (campoId.value === id) limparFormulario();
  salvarProdutos();
  renderizar();
}

function restaurarExemplos() {
  var confirmado = window.confirm(
    "Restaurar os dados de exemplo? Os produtos atuais serão substituídos."
  );
  if (!confirmado) return;
  localStorage.removeItem(CHAVE_STORAGE);
  produtos = carregarProdutos();
  limparFormulario();
  renderizar();
}

/* ---------- Eventos ---------- */
form.addEventListener("submit", salvarProduto);
btnCancelar.addEventListener("click", limparFormulario);
campoBusca.addEventListener("input", renderizarTabela);
filtroCategoria.addEventListener("change", renderizarTabela);
document.getElementById("btn-restaurar").addEventListener("click", restaurarExemplos);

/* ---------- Inicialização ---------- */
renderizar();
