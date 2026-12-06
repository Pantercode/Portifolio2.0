// Armazenamento das visitas num arquivo CSV privado no Vercel Blob (visitas/visitas.csv).
// Cada visita entra como uma linha avulsa em visitas/visitas-novas/ e é juntada ao CSV principal quando o painel abre.
// Na Vercel: Storage > Blob (acesso privado) conectado ao projeto cria BLOB_READ_WRITE_TOKEN.
// O arquivo não tem link público: só estas funções do servidor leem e gravam.
// Arquivos em api/ que começam com "_" não viram rotas.

import { reverse } from "node:dns/promises";
import { get, head, put, del, list, BlobPreconditionFailedError, BlobNotFoundError } from "@vercel/blob";

export const RETENCAO_DIAS = 365;   // linhas mais antigas saem do arquivo na próxima gravação
export const MAX_LINHAS = 20000;
const CAMINHO = () => process.env.VISITAS_CSV || "visitas/visitas.csv";
const COLUNAS = ["data_hora_utc", "dia", "horario", "tipo", "sessao", "origem", "site_origem", "idioma", "aparelho", "dominio"];
const TIPO = { v: "visita", d: "dominio", x: "excluir" };
const TIPO_INV = { visita: "v", dominio: "d", excluir: "x" };
const TZ = "America/Sao_Paulo";
const fmtDia = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" });
const fmtHora = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

export const configurado = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const campo = v => String(v ?? "").replace(/[",\r\n]/g, " ").trim(); // os valores já vêm validados; isso só garante o CSV

function linhaDe(r) {
  const d = new Date(r.t);
  return [r.t, fmtDia.format(d), fmtHora.format(d), TIPO[r.k] || r.k, r.sid || "", r.o || "", r.r || "", r.l || "",
    r.k === "v" ? (r.m ? "celular" : "computador") : "", r.dom || ""].map(campo).join(",");
}

function registroDe(linha) {
  const c = linha.split(",");
  return { t: c[0], k: TIPO_INV[c[3]] || c[3], sid: c[4] || null, o: c[5] || undefined, r: c[6] || null,
    l: c[7] || undefined, m: c[8] === "celular", dom: c[9] || undefined };
}

const naoExiste = e => e instanceof BlobNotFoundError || /not.?found|404/i.test(String(e?.message));

async function lerArquivo() {
  let info;
  try { info = await head(CAMINHO()); } catch (e) { if (naoExiste(e)) return { texto: "", etag: null }; throw e; }
  const res = await get(info.url, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return { texto: "", etag: null };
  // A ETag vem do head: no download de arquivos maiores ela chega "fraca" (W/"...") e o ifMatch recusaria.
  return { texto: await new Response(res.stream).text(), etag: info.etag };
}

const linhasDe = texto => texto.split(/\r?\n/).slice(1).filter(Boolean);
const limite = () => Date.now() - RETENCAO_DIAS * 864e5;
const NOVAS = () => CAMINHO().replace(/\.csv$/, "") + "-novas/"; // ex.: visitas/visitas-novas/
const OPCOES = { access: "private", contentType: "text/csv; charset=utf-8", addRandomSuffix: false, cacheControlMaxAge: 60 };
const conflito = e => e instanceof BlobPreconditionFailedError || /precondition|already exists|412|409/i.test(String(e?.message));

// Cada visita é gravada como uma linha CSV própria em visitas/visitas-novas/ (nunca há duas gravações no mesmo arquivo).
export async function gravar(registro) {
  const nome = `${registro.t.replace(/[:.]/g, "-")}-${registro.sid || "x"}-${Math.random().toString(36).slice(2, 8)}.csv`;
  await put(NOVAS() + nome, linhaDe(registro) + "\n", OPCOES);
}

async function listarNovas() {
  const blobs = [];
  let cursor;
  do {
    const r = await list({ prefix: NOVAS(), limit: 1000, cursor });
    blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return blobs;
}

// Junta as linhas novas no arquivo principal (visitas/visitas.csv), tira as mais antigas que a retenção e apaga as avulsas.
async function consolidar() {
  const novas = await listarNovas();
  if (!novas.length) return;
  const textos = [];
  for (let i = 0; i < novas.length; i += 25) {
    textos.push(...await Promise.all(novas.slice(i, i + 25).map(async b => {
      const r = await get(b.url, { access: "private", useCache: false });
      return r && r.statusCode === 200 ? (await new Response(r.stream).text()).trim() : "";
    })));
  }
  let ultimoErro;
  for (let tentativa = 0; tentativa < 4; tentativa++) {
    const { texto, etag } = await lerArquivo();
    const corte = limite();
    const linhas = [...linhasDe(texto), ...textos.filter(Boolean)]
      .filter(l => Date.parse(l.slice(0, l.indexOf(","))) >= corte)
      .sort((a, b) => a.slice(0, 24).localeCompare(b.slice(0, 24)));
    const csv = [COLUNAS.join(","), ...linhas.slice(-MAX_LINHAS)].join("\n") + "\n";
    try {
      await put(CAMINHO(), csv, { ...OPCOES, ...(etag ? { ifMatch: etag } : { allowOverwrite: false }) });
      for (let i = 0; i < novas.length; i += 500) await del(novas.slice(i, i + 500).map(b => b.url));
      return;
    } catch (e) {
      if (!conflito(e)) throw e;
      ultimoErro = e;
      await new Promise(r => setTimeout(r, 150 + Math.random() * 350));
    }
  }
  throw new Error("Não foi possível consolidar o CSV agora: " + (ultimoErro?.message || ""));
}

export async function ler() {
  await consolidar();
  const corte = limite();
  return linhasDe((await lerArquivo()).texto).map(registroDe).filter(r => r.t && Date.parse(r.t) >= corte);
}

export async function lerCsv() {
  await consolidar();
  return (await lerArquivo()).texto;
}

export async function apagarTudo() {
  const novas = await listarNovas();
  for (let i = 0; i < novas.length; i += 500) await del(novas.slice(i, i + 500).map(b => b.url));
  try { await del(CAMINHO()); } catch (e) { if (!(e instanceof BlobNotFoundError)) throw e; }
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

// Domínio da rede de onde a visita veio, pelo DNS reverso do IP (ex.: proxy.empresa.com.br -> empresa.com.br).
// Consulta só o DNS, sem serviços de terceiros. O IP é usado apenas nesta consulta e nunca é gravado.
// Em casa ou no 4G o resultado é o provedor de internet; o painel separa empresas de provedores.
const SEGUNDO_NIVEL = new Set(["com", "net", "org", "gov", "edu", "mil", "co", "ac", "adv", "eng", "ind", "inf", "art", "tec", "coop", "ltd", "plc", "ne", "or", "go"]);
const IP_PRIVADO = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|::1$|f[cd][0-9a-f]{2}:|fe80:)/i;

export function dominioRegistravel(host = "") {
  const p = String(host).toLowerCase().replace(/\.$/, "").split(".").filter(Boolean);
  if (p.length < 2 || p.some(x => !/^[a-z0-9-]+$/.test(x))) return "";
  const n = p.at(-1).length === 2 && SEGUNDO_NIVEL.has(p.at(-2)) && p.length >= 3 ? 3 : 2;
  return p.slice(-n).join(".").slice(0, 100);
}

export async function dominioDaRede(ip) {
  if (!ip || ip === "anon" || IP_PRIVADO.test(ip)) return "";
  try {
    const nomes = await Promise.race([reverse(ip), new Promise(r => setTimeout(() => r([]), 1500))]);
    return dominioRegistravel(nomes && nomes[0]);
  } catch { return ""; }
}

export const limparHost = (s = "") => String(s).toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 100);

export const ROBO = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|whatsapp|embedly|lighthouse|pingdom|uptime/i;
