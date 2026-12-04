// Vercel Serverless Function · POST /api/gestao
// Área restrita: só devolve os dados de visitas para quem informar a senha (variável ADMIN_PASSWORD).
// Ações: "entrar" {senha} -> {token} · "dados" {token} · "apagar" {token}

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { configurado, ler, lerCsv, apagarTudo, lerCorpo, ipDe, limitador, RETENCAO_DIAS } from "./_lib/visitas.js";

const TOKEN_HORAS = 8;
const tentativas = limitador(5, 15 * 60 * 1000); // 5 senhas erradas por IP a cada 15 min

const hash = s => createHash("sha256").update(String(s)).digest();
const igual = (a, b) => timingSafeEqual(hash(a), hash(b));
const assinar = (senha, exp) => createHmac("sha256", senha).update(`gestao:${exp}`).digest("base64url");

function tokenValido(senha, token) {
  const [exp, sig] = String(token || "").split(".");
  if (!exp || !sig || !(Number(exp) > Date.now())) return false;
  return igual(sig, assinar(senha, exp));
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const senha = process.env.ADMIN_PASSWORD || "";
  if (senha.length < 8) return res.status(503).json({ error: "Área de gestão não configurada (defina ADMIN_PASSWORD com 8+ caracteres na Vercel)." });

  const b = lerCorpo(req);
  const ip = ipDe(req);

  if (b.acao === "entrar") {
    if (tentativas.excedeu(ip)) return res.status(429).json({ error: "Muitas tentativas. Espere 15 minutos." });
    if (!igual(b.senha || "", senha)) {
      tentativas.contar(ip);
      return res.status(401).json({ error: "Senha incorreta." });
    }
    tentativas.limpar(ip);
    const exp = String(Date.now() + TOKEN_HORAS * 3600e3);
    return res.status(200).json({ token: `${exp}.${assinar(senha, exp)}`, armazenamento: configurado() });
  }

  if (!tokenValido(senha, b.token)) return res.status(401).json({ error: "Sessão expirada. Entre de novo." });
  if (!configurado()) return res.status(503).json({ error: "Armazenamento não conectado: crie um Blob privado em Storage na Vercel (BLOB_READ_WRITE_TOKEN)." });

  try {
    if (b.acao === "dados") return res.status(200).json({ registros: await ler(), retencaoDias: RETENCAO_DIAS });
    if (b.acao === "csv") return res.status(200).json({ csv: await lerCsv() });
    if (b.acao === "apagar") { await apagarTudo(); return res.status(200).json({ ok: true }); }
    return res.status(400).json({ error: "Ação desconhecida." });
  } catch (e) {
    return res.status(502).json({ error: "Falha ao acessar o arquivo de visitas. Tente de novo em instantes." });
  }
}
