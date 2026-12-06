# Portfólio · Marcell Felipe

Site estático (HTML, CSS e JavaScript puro) com um assistente de IA (Google Gemini) rodando numa
Vercel Function. Não precisa de build nem de framework.

## Estrutura

```
index.html                 página única
assets/styles.css          visual base (tema escuro)
assets/fx.css · fx.js      efeitos futuristas (paletas, glitch, cursor, partículas)
assets/chat.css · chat.js  assistente Marcell.AI (chat flutuante)
assets/app.js              explorador de projetos, busca Ctrl K, painel de detalhes, trajetória
assets/data.js             TODO o conteúdo: textos, links, painéis, carreira, imagens
assets/sql/*.sql.txt       queries dos projetos de SQL
api/chat.js                função serverless que conversa com o Gemini (a chave fica só aqui)
api/_knowledge/linkedin.md base de conhecimento da IA (perfil do LinkedIn, sem telefone/e-mail/endereço)
img/                       imagens (foto já incluída; o resto vem do script abaixo)
scripts/baixar-imagens.mjs baixa as imagens do portfólio antigo (rodar uma vez)
vercel.json · package.json configuração da Vercel
```

## 1. Baixar as imagens (uma vez, no seu computador)

Com o Node 20+ instalado, na pasta do projeto:

```bash
node scripts/baixar-imagens.mjs
```

Salva em `img/` a imagem de ferramentas, as 8 certificações, os 3 selos da Alura e os prints
dos projetos de Python e SQL. Depois pode apagar a pasta `scripts/`.

## 2. Subir para o GitHub

```bash
git init
git add .
git commit -m "Portfólio com IA"
git branch -M main
git remote add origin https://github.com/Pantercode/portfolio.git   # crie o repositório vazio antes
git push -u origin main
```

## 3. Publicar na Vercel

1. vercel.com → **Add New → Project** → importe o repositório.
2. **Framework Preset:** `Other`. Build Command e Output Directory: deixe em branco.
3. A chave do Gemini já está no `api/chat.js` (só no servidor). **Deixe o repositório do GitHub como Private.**
   Se quiser trocar a chave sem mexer no código, adicione em **Environment Variables**:
   - `GEMINI_API_KEY` = sua chave (pegue grátis em https://aistudio.google.com/apikey)
   - (opcional) `GEMINI_MODEL` = modelo preferido. Se não informar, o site tenta
     `gemini-flash-latest`, depois `gemini-2.5-flash` e `gemini-2.5-flash-lite`.
4. **Deploy.** Se trocar a variável depois, faça *Redeploy*.

A chave nunca vai para o navegador: o chat chama `/api/chat`, que roda no servidor da Vercel,
com limite de 20 perguntas a cada 10 minutos por visitante.

Sem a chave (ou ao abrir o site localmente), o chat funciona em **modo demonstração**:
ele busca nos projetos e devolve links, sem IA.

## Visitantes e área de gestão (`/gestao`)

O site registra cada visita (uma por sessão) com **dia e horário, origem** (LinkedIn, Google, GitHub, direto,
outros sites), idioma, se foi pelo celular e o **domínio da rede** de onde veio (DNS reverso do IP: na rede de uma
empresa aparece `empresa.com.br`; em casa ou no 4G, o provedor). O IP é descartado na hora. Nada aparece na tela do visitante. Não grava nome, e-mail, IP nem
cookies; os registros valem por 365 dias. Quem ativa o Global Privacy Control / Do Not Track não é registrado.
(Um site não consegue saber o e-mail de quem visita sem a pessoa digitar.)

O painel fica em `/gestao` (botão "Gestão" no rodapé) e só abre com a senha, conferida no servidor.

Os dados ficam num **arquivo CSV privado** no Vercel Blob: `visitas/visitas.csv` (colunas `data_hora_utc, dia,
horario, tipo, sessao, origem, site_origem, idioma, aparelho, dominio`; `dominio` é o domínio da rede, horário de Brasília). Cada visita é gravada
como uma linha avulsa em `visitas/visitas-novas/` e entra no CSV principal quando o painel é aberto, assim visitas
simultâneas nunca se sobrescrevem. O painel baixa o CSV do período ou o arquivo completo.

Para ligar na Vercel:
1. **Storage → Create → Blob**, com acesso **privado**, conectado ao projeto. A Vercel cria `BLOB_READ_WRITE_TOKEN`
   sozinha. (Pelo terminal: `vercel blob create-store portfolio-visitas --access private --yes`.)
2. Em **Settings → Environment Variables**, adicione:
   - `ADMIN_PASSWORD` = a senha da página de gestão (8+ caracteres).
3. **Redeploy.**

Seus próprios acessos não contam: entre em `/gestao` uma vez em cada navegador, ou abra o site uma vez com
`?nao-contar` no fim do endereço (útil no celular e no navegador do app do LinkedIn).

LinkedIn é detectado pela página de origem e pelo navegador interno do app. Para garantir, use links com
`?utm_source=linkedin` nos posts e no perfil (ex.: `https://seusite.vercel.app/?utm_source=linkedin`).

Arquivos: `api/visita.js` (registro), `api/gestao.js` (login e dados), `api/_lib/visitas.js` (CSV no Blob),
`assets/visitas.js` (registro), `gestao.html` + `assets/gestao.js` (painel).

## Base de conhecimento da IA

A IA responde usando `assets/data.js` (projetos, trajetória, certificações) **e** `api/_knowledge/linkedin.md`
(o PDF do seu LinkedIn em texto). Para atualizar, exporte o PDF de novo no LinkedIn
(Perfil → Mais → Salvar como PDF), troque o texto desse arquivo e faça um novo deploy.

## 4. Editar conteúdo

Tudo fica em `assets/data.js`. A IA lê esse mesmo arquivo, então qualquer projeto novo
já passa a ser conhecido por ela no próximo deploy.

**Versão em inglês:** o botão PT | EN no topo troca o idioma (também dá para abrir com `?lang=en`).
Os textos em inglês dos projetos, bio e carreira ficam em `assets/data.en.js`, com o mesmo `id` do
projeto em `data.js`. Ao criar ou mudar um projeto, atualize os dois arquivos; se um projeto não tiver
tradução, ele aparece em português na versão em inglês. Textos fixos da página usam os atributos
`data-en` no `index.html`, e a lógica de idioma fica em `assets/i18n.js`.

Categorias: powerbi, python, iot, web, visao, sql, appscript, langchain, dbt, looker, metabase.
Cada projeto aceita: `summary`, `intro`, `sections` (`h`, `p`, `ul`, `ol`, `pre`), `stack`,
`links` (`primary: true` destaca o botão), `embed` (`powerbi`, `looker` ou `pdf`),
`code` (arquivo .sql.txt), `images` e `live: true` (selo "No ar").

## Teste local

```bash
npx vercel dev      # com a IA (pede login na Vercel e lê o .env.local)
# ou
npx serve .         # só o site, chat em modo demonstração
```
