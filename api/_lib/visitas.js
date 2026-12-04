// Armazenamento das visitas (Upstash Redis via REST, sem dependências).
// Na Vercel: Storage > Upstash Redis > Connect. A integração cria KV_REST_API_URL e KV_REST_API_TOKEN.
// Arquivos em api/ que começam com "_" não viram rotas.

export const CHAVE = "portfolio:visitas";
export const MAX_REGISTROS = 20000;
export const RETENCAO_DIAS = 365; // registros mais antigos são ignorados e somem com o limite da lista

const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
export const configurado = () => Boolean(url() && token());

async function pipeline(comandos) {
  const r = await fetch(url().replace(/\/$/, "") + "/pipeline", {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    body: JSON.stringify(comandos)
  });
  if (!r.ok) throw new Error(`Redis respondeu ${r.status}`);
  const out = await r.json();
  const erro = out.find(x => x && x.error);
  if (erro) throw new Error(erro.error);
  return out.map(x => x.result);
}

export async function gravar(registro) {
  await pipeline([["LPUSH", CHAVE, JSON.stringify(registro)], ["LTRIM", CHAVE, 0, MAX_REGISTROS - 1]]);
}

export async function ler() {
  const [lista] = await pipeline([["LRANGE", CHAVE, 0, -1]]);
  const limite = Date.now() - RETENCAO_DIAS * 864e5;
  return (lista || []).map(s => { try { return JSON.parse(s); } catch { return null; } })
    .filter(r => r && Date.parse(r.t) >= limite);
}

export async function apagarTudo() {
  await pipeline([["DEL", CHAVE]]);
}

export function lerCorpo(req) {
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch { return {}; } }
  return req.body || {};
}

export const ipDe = req => (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";

// Limite simples por IP, só em memória (o IP não é gravado em lugar nenhum).
export function limitador(max, janelaMs) {
  const mapa = new Map();
  return {
    excedeu(chave) {
      const agora = Date.now();
      const lista = (mapa.get(chave) || []).filter(t => agora - t < janelaMs);
      mapa.set(chave, lista);
      return lista.length >= max;
    },
    contar(chave) { (mapa.get(chave) || mapa.set(chave, []).get(chave)).push(Date.now()); },
    limpar(chave) { mapa.delete(chave); }
  };
}

// De onde a pessoa veio. LinkedIn é detectado pela página de origem (linkedin.com, lnkd.in,
// app do Android), pelo navegador interno do app do LinkedIn ou por um link com utm_source=linkedin.
export function origemDe({ ref = "", utm = "", ua = "" }) {
  const r = ref.toLowerCase(), u = utm.toLowerCase();
  if (u.includes("linkedin") || r.includes("linkedin") || r === "lnkd.in" || /LinkedInApp/i.test(ua)) return "linkedin";
  if (!r && !u) return "direto";
  if (u.includes("google") || /(^|\.)google\./.test(r)) return "google";
  if (u.includes("github") || /(^|\.)github\.(com|io)$/.test(r)) return "github";
  if (/(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(r)) return "busca";
  return "outro";
}

export const limparHost = (s = "") => String(s).toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 100);

export const ROBO = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|whatsapp|embedly|lighthouse|pingdom|uptime/i;
