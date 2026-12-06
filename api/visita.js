// Vercel Serverless Function · POST /api/visita
// Registra uma visita anônima: dia e horário, origem, site de origem, idioma e tipo de aparelho.
// Não recebe nem grava nome, e-mail ou IP.

import { configurado, gravar, lerCorpo, ipDe, limitador, origemDe, limparHost, ROBO } from "./_lib/visitas.js";

const limite = limitador(40, 10 * 60 * 1000);
const SID = /^[a-z0-9]{8,32}$/i;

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

    return res.status(400).json({ error: "Ação desconhecida." });
  } catch (e) {
    return res.status(502).json({ error: "Não foi possível registrar agora." });
  }
}
