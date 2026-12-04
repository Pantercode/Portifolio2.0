/* Visitas do portfólio.
   1) Registra a visita uma vez por sessão: origem (LinkedIn, Google, direto...), idioma e se é celular.
      Sem cookies, sem IP gravado, sem nome.
   2) Mostra um cartão opcional pedindo o e-mail profissional. O servidor guarda SÓ o domínio.
   Não registra nada no navegador de quem já entrou na área de gestão nem quando o visitante pede
   para não ser rastreado (Global Privacy Control / Do Not Track). */
(function () {
  const L = window.L || (pt => pt);
  const API = "/api/visita";
  const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const ss = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch { return null; } };

  if (ls("portfolio-gestao") === "1" || navigator.webdriver) return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;

  let sid = ss("portfolio-sid");
  if (!sid) { sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); ss("portfolio-sid", sid); }

  let ref = "";
  try { const u = new URL(document.referrer); if (u.host && u.host !== location.host) ref = u.host; } catch { }
  const utm = new URLSearchParams(location.search).get("utm_source") || "";
  const base = { sid, ref, utm, lang: window.LANG === "en" ? "en" : "pt" };

  const enviar = (dados) => fetch(API, {
    method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
    body: JSON.stringify({ ...base, ...dados })
  });

  if (!ss("portfolio-visita")) {
    ss("portfolio-visita", "1");
    enviar({ acao: "visita", mobile: matchMedia("(max-width: 820px)").matches }).catch(() => { });
  }

  /* ---------- cartão opcional do e-mail ---------- */
  if (ls("portfolio-dominio")) return; // já respondeu ou fechou

  function mostrar() {
    if (document.querySelector(".vis-card")) return;
    const card = document.createElement("aside");
    card.className = "vis-card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", L("Deixe seu e-mail profissional", "Leave your work email"));
    card.innerHTML = `
      <button class="vis-x" type="button" aria-label="${L("Fechar", "Close")}">&times;</button>
      <b class="vis-h">${L("De qual empresa você é?", "Which company are you from?")}</b>
      <p class="vis-p">${L("Se quiser, deixe seu e-mail profissional. Guardo <b>só o domínio</b> (ex.: empresa.com.br) para saber quais empresas conheceram meu trabalho.",
                          "If you like, leave your work email. I keep <b>only the domain</b> (e.g. company.com) to know which companies have seen my work.")}</p>
      <form class="vis-f" novalidate>
        <input type="email" name="email" required autocomplete="email" inputmode="email" maxlength="120"
          placeholder="${L("voce@empresa.com.br", "you@company.com")}" aria-label="E-mail" />
        <button type="submit">${L("Enviar", "Send")}</button>
      </form>
      <small class="vis-s">${L("Opcional. O e-mail completo, seu nome e seu IP não são salvos.", "Optional. Your full email, name and IP are not stored.")}</small>`;
    document.body.appendChild(card);
    requestAnimationFrame(() => card.classList.add("on"));

    const fechar = (motivo) => { ls("portfolio-dominio", motivo); card.classList.remove("on"); setTimeout(() => card.remove(), 400); };
    card.querySelector(".vis-x").onclick = () => fechar("fechado");
    const form = card.querySelector("form"), input = form.email, btn = form.querySelector("button");
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!input.checkValidity() || !input.value.includes(".")) { input.focus(); card.classList.add("err"); return; }
      card.classList.remove("err"); btn.disabled = true;
      try {
        const r = await enviar({ acao: "dominio", email: input.value });
        const j = await r.json().catch(() => ({}));
        if (j.dono) ls("portfolio-gestao", "1"); // o dono do site: este navegador para de contar
        if (!r.ok) throw 0;
        card.querySelector(".vis-p").innerHTML = L("Obrigado! Fique à vontade para me chamar no LinkedIn.", "Thank you! Feel free to reach out on LinkedIn.");
        form.remove();
        setTimeout(() => fechar("enviado"), 2200);
      } catch { btn.disabled = false; card.classList.add("err"); }
    };
  }

  // Aparece depois de 25 s no site e de a pessoa sair do topo, para não atrapalhar a primeira impressão.
  let tempo = false, rolou = false;
  const tentar = () => { if (tempo && rolou) mostrar(); };
  setTimeout(() => { tempo = true; tentar(); }, 25000);
  addEventListener("scroll", function f() { if (scrollY > innerHeight * 0.8) { rolou = true; removeEventListener("scroll", f); tentar(); } }, { passive: true });
})();
