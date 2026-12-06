/* Página de gestão: login com senha (conferida no servidor) e painel de visitantes. */
(function () {
  const $ = id => document.getElementById(id);
  const API = "/api/gestao";
  const TZ = "America/Sao_Paulo";
  // Domínios de provedores de internet, operadoras e nuvens: a visita veio de casa, do 4G ou de um servidor, não de uma empresa.
  const PROVEDORES = /(^|\.)(telesp|vivo|telefonica|claro|net|netcombo|virtua|embratel|oi|brasiltelecom|telemar|tim|timbrasil|gvt|algar|algartelecom|ctbc|copel|sercomtel|brisanet|desktop|unifique|giga|vero|americanet|ligga|uol|terra|ig|starlink|comcast|verizon|att|sbcglobal|spectrum|charter|cox|rr|vodafone|orange|movistar|telmex|amazonaws|googleusercontent|google|cloudflare|azure|microsoft|akamai|linode|digitalocean|ovh|hetzner|contabo|oraclecloud|fastly|vultr)\.[a-z.]+$/;
  const tipoDom = d => PROVEDORES.test(d) || /(^|[.-])(dsl|dyn|dynamic|pool|cable|fibra|fiber|broadband|isp|telecom|internet)([.-]|$)|\.net\.br$/.test(d) ? "provedor" : "empresa";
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

  // Visitas do período escolhido, mais recentes primeiro (ignora acessos antigos marcados como do dono do site).
  function dadosDoPeriodo() {
    const desde = Date.now() - Number($("periodo").value) * 864e5;
    const excluidos = new Set(registros.filter(r => r.k === "x" && r.sid).map(r => r.sid));
    return registros.filter(r => r.k === "v" && Date.parse(r.t) >= desde && !(r.sid && excluidos.has(r.sid)))
      .sort((a, b) => b.t.localeCompare(a.t));
  }

  function tabela(el, cabecalho, linhas, vazio) {
    el.innerHTML = `<thead><tr>${cabecalho.map(([t, c]) => `<th class="${c || ""}">${t}</th>`).join("")}</tr></thead>
      <tbody>${linhas.length ? linhas.join("") : `<tr><td class="vazio" colspan="${cabecalho.length}">${vazio}</td></tr>`}</tbody>`;
  }

  const tagOrigem = o => `<span class="g-tag ${o === "linkedin" ? "linkedin" : ""}">${esc(ORIGENS[o] || o)}</span>`;

  function desenhar() {
    const visitas = dadosDoPeriodo();
    const total = visitas.length;
    const linkedin = visitas.filter(v => v.o === "linkedin").length;
    const celular = visitas.filter(v => v.m).length;
    const hojeTxt = dia(new Date().toISOString());
    const hoje = visitas.filter(v => dia(v.t) === hojeTxt).length;

    // domínios das redes de onde vieram as visitas
    const agg = new Map();
    visitas.filter(v => v.dom).forEach(v => {
      const a = agg.get(v.dom) || { dom: v.dom, n: 0, li: 0, ultimo: v.t };
      a.n++; if (v.o === "linkedin") a.li++; if (v.t > a.ultimo) a.ultimo = v.t;
      agg.set(v.dom, a);
    });
    const listaDom = [...agg.values()].map(a => ({ ...a, tipo: tipoDom(a.dom) }))
      .sort((a, b) => (a.tipo === b.tipo ? b.ultimo.localeCompare(a.ultimo) : a.tipo === "empresa" ? -1 : 1));
    const empresas = listaDom.filter(d => d.tipo === "empresa").length;

    $("kpis").innerHTML = [
      [total, "Visitas", ""],
      [linkedin, "Vieram do LinkedIn", pct(linkedin, total) + " das visitas"],
      [empresas, "Empresas identificadas", `${hoje} visita(s) hoje`],
      [pct(celular, total), "Pelo celular", `${total - celular} pelo computador`]
    ].map(([v, l, s]) => `<div class="g-kpi"><b>${v}</b><span>${l}</span>${s ? `<small>${s}</small>` : ""}</div>`).join("");

    tabela($("tDominios"), [["Domínio"], ["Tipo"], ["Visitas", "num"], ["Do LinkedIn", "num"], ["Última visita"]],
      listaDom.map(d => `<tr><td><b>${esc(d.dom)}</b></td>
        <td>${d.tipo === "empresa" ? `<span class="g-tag corp">empresa</span>` : `<span class="g-tag">provedor de internet</span>`}</td>
        <td class="num">${d.n}</td><td class="num">${d.li ? `<span class="g-tag linkedin">${d.li}</span>` : "0"}</td>
        <td>${dia(d.ultimo)} ${hora(d.ultimo)}</td></tr>`),
      "Nenhum domínio identificado neste período.");

    // resumo por dia (mais recente primeiro)
    const porDia = new Map();
    visitas.forEach(v => {
      const d = dia(v.t), a = porDia.get(d) || { d, sem: diaSemana(v.t), n: 0, li: 0, primeira: v.t, ultima: v.t };
      a.n++; if (v.o === "linkedin") a.li++;
      if (v.t < a.primeira) a.primeira = v.t; if (v.t > a.ultima) a.ultima = v.t;
      porDia.set(d, a);
    });
    tabela($("tDias"), [["Dia"], ["Semana"], ["Visitas", "num"], ["Do LinkedIn", "num"], ["Primeira"], ["Última"]],
      [...porDia.values()].map(a => `<tr><td><b>${a.d}</b></td><td>${a.sem}</td><td class="num">${a.n}</td>
        <td class="num">${a.li ? `<span class="g-tag linkedin">${a.li}</span>` : "0"}</td><td>${hora(a.primeira)}</td><td>${hora(a.ultima)}</td></tr>`),
      "Nenhuma visita neste período.");

    const porOrigem = Object.keys(ORIGENS).map(o => [o, visitas.filter(v => v.o === o).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    tabela($("tOrigens"), [["Origem"], ["Visitas", "num"], ["%", "num"]],
      porOrigem.map(([o, n]) => `<tr><td>${tagOrigem(o)}</td><td class="num">${n}</td><td class="num">${pct(n, total)}</td></tr>`),
      "Nenhuma visita neste período.");

    tabela($("tVisitas"), [["Dia"], ["Semana"], ["Horário"], ["Origem"], ["Domínio da rede"], ["Site de origem"], ["Idioma"], ["Aparelho"]],
      visitas.slice(0, 300).map(v => `<tr><td>${dia(v.t)}</td><td>${diaSemana(v.t)}</td><td>${hora(v.t)}</td><td>${tagOrigem(v.o)}</td>
        <td>${v.dom ? esc(v.dom) : "–"}</td><td>${esc(v.r || "–")}</td><td>${v.l === "en" ? "Inglês" : "Português"}</td><td>${v.m ? "Celular" : "Computador"}</td></tr>`),
      "Nenhuma visita neste período.");
  }

  $("csv").onclick = () => {
    const visitas = dadosDoPeriodo();
    const linhas = [["Dia", "Semana", "Horário", "Origem", "Domínio da rede", "Tipo", "Site de origem", "Idioma", "Aparelho"]];
    visitas.forEach(v => linhas.push([dia(v.t), diaSemana(v.t), hora(v.t), ORIGENS[v.o] || v.o, v.dom || "", v.dom ? (tipoDom(v.dom) === "empresa" ? "Empresa" : "Provedor de internet") : "", v.r || "", v.l === "en" ? "Inglês" : "Português", v.m ? "Celular" : "Computador"]));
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
