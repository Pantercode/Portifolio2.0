// Vercel Serverless Function · POST /api/visita
// Registra uma visita anônima (origem, idioma e tipo de aparelho) e, se o visitante quiser,
// o DOMÍNIO do e-mail que ele digitou. O e-mail completo nunca é gravado nem registrado em log.

import { configurado, gravar, lerCorpo, ipDe, limitador, origemDe, limparHost, ROBO } from "./_lib/visitas.js";

const limite = limitador(40, 10 * 60 * 1000);
const SID = /^[a-z0-9]{8,32}$/i;
const EMAIL = /^[^\s@]{1,64}@([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)$/i;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const ua = String(req.headers["user-agent"] || "");
  if (!configurado() || ROBO.test(ua)) return res.status(204).end();

  const ip = ipDe(req);
  if (limite.excedeu(ip)) return res.status(429).json({ error: "Muitas requisições." });
  limite.contar(ip);

  const b = lerCorpo(req);
  const sid = SID.test(b.sid || "") ? b.sid : null;
  const t = new Date().toISOString();

  try {
    if (b.acao === "visita") {
      const ref = limparHost(b.ref);
      await gravar({
        k: "v", sid, t,
        o: origemDe({ ref, utm: String(b.utm || "").slice(0, 60), ua }),
        r: ref || null,
        l: b.lang === "en" ? "en" : "pt",
        m: Boolean(b.mobile)
      });
      return res.status(204).end();
    }

    if (b.acao === "dominio") {
      const m = EMAIL.exec(String(b.email || "").trim());
      if (!m) return res.status(400).json({ error: "E-mail inválido." });
      // E-mails do dono do site (variável EXCLUIR_EMAILS, separados por vírgula) não contam como visitante:
      // nada do e-mail é gravado, só uma marca para o painel ignorar a visita desta sessão.
      const email = String(b.email).trim().toLowerCase();
      const meus = String(process.env.EXCLUIR_EMAILS || "").toLowerCase().split(",").map(s => s.trim()).filter(Boolean);
      if (meus.includes(email)) {
        if (sid) await gravar({ k: "x", sid, t });
        return res.status(200).json({ ok: true, dono: true });
      }
      await gravar({ k: "d", sid, t, dom: m[1].toLowerCase(), o: origemDe({ ref: limparHost(b.ref), utm: String(b.utm || "").slice(0, 60), ua }) });
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Ação desconhecida." });
  } catch (e) {
    return res.status(502).json({ error: "Não foi possível registrar agora." });
  }
}
