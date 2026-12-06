/* Visitas do portfólio: registra cada visita uma vez por sessão, sem nada aparecer na tela.
   Guarda só dia e horário, origem (LinkedIn, Google, direto...), site de origem, idioma e se é celular.
   Sem cookies, sem IP gravado, sem nome, sem e-mail.
   Não conta: o navegador de quem entrou na área de gestão, quem abre o site com ?nao-contar
   (para o dono desligar a contagem no celular, por exemplo) e quem pede para não ser rastreado
   (Global Privacy Control / Do Not Track). */
(function () {
  const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const ss = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch { return null; } };

  const params = new URLSearchParams(location.search);
  if (params.has("nao-contar")) ls("portfolio-gestao", "1");
  if (ls("portfolio-gestao") === "1" || navigator.webdriver) return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;
  if (ss("portfolio-visita")) return; // já contou nesta sessão

  let sid = ss("portfolio-sid");
  if (!sid) { sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); ss("portfolio-sid", sid); }

  let ref = "";
  try { const u = new URL(document.referrer); if (u.host && u.host !== location.host) ref = u.host; } catch { }

  ss("portfolio-visita", "1");
  fetch("/api/visita", {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({
      acao: "visita", sid, ref, utm: params.get("utm_source") || "",
      lang: window.LANG === "en" ? "en" : "pt", mobile: matchMedia("(max-width: 820px)").matches
    })
  }).catch(() => { });
})();
