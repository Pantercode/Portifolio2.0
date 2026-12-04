/* Página de gestão: login com senha (conferida no servidor) e painel de visitantes. */
(function () {
  const $ = id => document.getElementById(id);
  const API = "/api/gestao";
  const TZ = "America/Sao_Paulo";
  const PESSOAIS = new Set(["gmail.com", "googlemail.com", "hotmail.com", "hotmail.com.br", "outlook.com", "outlook.com.br", "live.com", "msn.com",
    "yahoo.com", "yahoo.com.br", "icloud.com", "me.com", "bol.com.br", "uol.com.br", "terra.com.br", "ig.com.br", "proton.me", "protonmail.com", "aol.com"]);
  const ORIGENS = { linkedin: "LinkedIn", google: "Google", github: "GitHub", busca: "Outros buscadores", direto: "Direto (link ou digitado)", outro: "Outros sites" };

  const fmtDia = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });
  const fmtHora = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
  const fmtSemana = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, weekday: "short" });
  const dia = t => fmtDia.format(new Date(t));
  const hora = t => fmtHora.format(new Date(t));
  const diaSemana = t => fmtSemana.format(new Date(t)).replace(".", "");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (a, b) => b ? Math.round(a / b * 100) + "%" : "–";

  let token = sessionStorage.getItem("gestao-token") || "";
  let registros = [];

  async function chamar(corpo) {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error || `Erro ${r.status}`); e.status = r.status; throw e; }
    return j;
  }

  function mostrarPainel(on) {
    $("login").hidden = on; $("painel").hidden = !on; $("acoes").hidden = !on;
  }

  $("login").onsubmit = async e => {
    e.preventDefault();
    const btn = e.target.querySelector("button"); btn.disabled = true; $("msgLogin").textContent = "";
    try {
      const j = await chamar({ acao: "entrar", senha: $("senha").value });
      token = j.token; sessionStorage.setItem("gestao-token", token);
      localStorage.setItem("portfolio-gestao", "1"); // este navegador deixa de contar como visitante
      $("senha").value = "";
      mostrarPainel(true); carregar();
    } catch (err) { $("msgLogin").textContent = err.message; }
    btn.disabled = false;
  };

  $("sair").onclick = () => { token = ""; sessionStorage.removeItem("gestao-token"); registros = []; mostrarPainel(false); $("senha").focus(); };
  $("atualizar").onclick = () => carregar();
  $("periodo").onchange = () => desenhar();

  $("apagar").onclick = async () => {
    if (!confirm("Apagar TODOS os registros de visitas? Isso não pode ser desfeito.")) return;
    try { await chamar({ acao: "apagar", token }); registros = []; desenhar(); $("msg").textContent = "Dados apagados."; }
    catch (err) { tratarErro(err); }
  };

  function tratarErro(err) {
    if (err.status === 401) { $("sair").onclick(); $("msgLogin").textContent = err.message; return; }
    $("msg").textContent = err.message;
  }

  async function carregar() {
    $("msg").textContent = "Carregando…";
    try {
      const j = await chamar({ acao: "dados", token });
      registros = j.registros || [];
      $("retencao").textContent = j.retencaoDias || 365;
      $("msg").textContent = "";
      desenhar();
    } catch (err) { tratarErro(err); }
  }

  // Junta visitas e domínios do mesmo acesso (sid) e tira os acessos marcados como do dono do site.
  function dadosDoPeriodo() {
    const dias = Number($("periodo").value);
    const desde = Date.now() - dias * 864e5;
    const excluidos = new Set(registros.filter(r => r.k === "x" && r.sid).map(r => r.sid));
    const noPeriodo = registros.filter(r => Date.parse(r.t) >= desde && !(r.sid && excluidos.has(r.sid)));
    const visitas = noPeriodo.filter(r => r.k === "v").sort((a, b) => b.t.localeCompare(a.t));
    const dominios = noPeriodo.filter(r => r.k === "d");
    const domPorSid = new Map(dominios.filter(d => d.sid).map(d => [d.sid, d.dom]));
    visitas.forEach(v => { v.dom = v.sid ? domPorSid.get(v.sid) || "" : ""; });
    return { visitas, dominios };
  }

  function tabela(el, cabecalho, linhas, vazio) {
    el.innerHTML = `<thead><tr>${cabecalho.map(([t, c]) => `<th class="${c || ""}">${t}</th>`).join("")}</tr></thead>
      <tbody>${linhas.length ? linhas.join("") : `<tr><td class="vazio" colspan="${cabecalho.length}">${vazio}</td></tr>`}</tbody>`;
  }

  const tagOrigem = o => `<span class="g-tag ${o === "linkedin" ? "linkedin" : ""}">${esc(ORIGENS[o] || o)}</span>`;

  function desenhar() {
    const { visitas, dominios } = dadosDoPeriodo();
    const total = visitas.length;
    const linkedin = visitas.filter(v => v.o === "linkedin").length;
    const celular = visitas.filter(v => v.m).length;

    // domínios agregados
    const agg = new Map();
    dominios.forEach(d => {
      const a = agg.get(d.dom) || { dom: d.dom, n: 0, li: false, primeiro: d.t, ultimo: d.t };
      a.n++; a.li = a.li || d.o === "linkedin";
      if (d.t < a.primeiro) a.primeiro = d.t; if (d.t > a.ultimo) a.ultimo = d.t;
      agg.set(d.dom, a);
    });
    const listaDom = [...agg.values()].sort((a, b) => b.ultimo.localeCompare(a.ultimo));
    const corporativos = listaDom.filter(d => !PESSOAIS.has(d.dom)).length;

    $("kpis").innerHTML = [
      [total, "Visitas", ""],
      [linkedin, "Vieram do LinkedIn", pct(linkedin, total) + " das visitas"],
      [corporativos, "Empresas (domínios corporativos)", `${listaDom.length} domínio(s) no total`],
      [pct(celular, total), "Pelo celular", `${total - celular} pelo computador`]
    ].map(([v, l, s]) => `<div class="g-kpi"><b>${v}</b><span>${l}</span>${s ? `<small>${s}</small>` : ""}</div>`).join("");

    tabela($("tDominios"), [["Domínio"], ["Tipo"], ["Vezes", "num"], ["Veio do LinkedIn"], ["Primeira vez"], ["Última vez"]],
      listaDom.map(d => `<tr><td><b>${esc(d.dom)}</b></td>
        <td>${PESSOAIS.has(d.dom) ? `<span class="g-tag">pessoal</span>` : `<span class="g-tag corp">corporativo</span>`}</td>
        <td class="num">${d.n}</td><td>${d.li ? `<span class="g-tag linkedin">sim</span>` : "não"}</td>
        <td>${dia(d.primeiro)} ${hora(d.primeiro)}</td><td>${dia(d.ultimo)} ${hora(d.ultimo)}</td></tr>`),
      "Nenhum visitante informou o e-mail neste período.");

    const porOrigem = Object.keys(ORIGENS).map(o => [o, visitas.filter(v => v.o === o).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    tabela($("tOrigens"), [["Origem"], ["Visitas", "num"], ["%", "num"]],
      porOrigem.map(([o, n]) => `<tr><td>${tagOrigem(o)}</td><td class="num">${n}</td><td class="num">${pct(n, total)}</td></tr>`),
      "Nenhuma visita neste período.");

    tabela($("tVisitas"), [["Dia"], ["Semana"], ["Horário"], ["Origem"], ["Site de origem"], ["Idioma"], ["Aparelho"], ["Domínio"]],
      visitas.slice(0, 300).map(v => `<tr><td>${dia(v.t)}</td><td>${diaSemana(v.t)}</td><td>${hora(v.t)}</td><td>${tagOrigem(v.o)}</td>
        <td>${esc(v.r || "–")}</td><td>${v.l === "en" ? "Inglês" : "Português"}</td><td>${v.m ? "Celular" : "Computador"}</td><td>${esc(v.dom || "–")}</td></tr>`),
      "Nenhuma visita neste período.");
  }

  $("csv").onclick = () => {
    const { visitas, dominios } = dadosDoPeriodo();
    const linhas = [["Dia", "Horário", "Origem", "Site de origem", "Idioma", "Aparelho", "Domínio"]];
    visitas.forEach(v => linhas.push([dia(v.t), hora(v.t), ORIGENS[v.o] || v.o, v.r || "", v.l === "en" ? "Inglês" : "Português", v.m ? "Celular" : "Computador", v.dom || ""]));
    // domínios enviados em acessos sem visita registrada no período (raro) também entram
    const comVisita = new Set(visitas.map(v => v.dom).filter(Boolean));
    dominios.filter(d => !comVisita.has(d.dom)).forEach(d => linhas.push([dia(d.t), hora(d.t), ORIGENS[d.o] || d.o, "", "", "", d.dom]));
    const csv = "﻿" + linhas.map(l => l.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.download = `visitantes-portfolio-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  // O arquivo exatamente como está guardado no servidor (visitas/visitas.csv), com todas as linhas.
  $("csvBruto").onclick = async () => {
    try {
      const { csv } = await chamar({ acao: "csv", token });
      if (!csv) { $("msg").textContent = "O arquivo ainda está vazio."; return; }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
      a.download = "visitas.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (err) { tratarErro(err); }
  };

  if (token) { mostrarPainel(true); carregar(); } else { $("senha").focus(); }
})();
