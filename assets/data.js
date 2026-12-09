/* Conteúdo do portfólio de Marcell Felipe.
   Para editar textos, links ou imagens, altere apenas este arquivo. */

const PB = (r) => `https://app.powerbi.com/view?r=${r}`;
const DRIVE = (id) => `https://drive.google.com/file/d/${id}/view`;
const DRIVE_EMBED = (id) => `https://drive.google.com/file/d/${id}/preview`;

window.PORTFOLIO = {
  person: {
    name: "Marcell Felipe",
    fullName: "Marcell Felipe de Paula Oliveira",
    role: "Supervisor de Dados",
    tagline: "Analytics Engineering · IA Generativa, LLM e RAG · Análise de Dados",
    location: "Belo Horizonte, MG · Brasil",
    photo: "img/marcell_bonitao.jpg",
    bioTitle: "Quem sou eu",
    bio: "Sou líder técnico de dados e concilio a condução do time com o desenvolvimento direto das soluções. Na Shopee, como Supervisor de Dados do SOC MG4, defino a arquitetura e os padrões técnicos do time e construo junto com ele: consultas em Presto SQL no DataSuite, automações em Python integradas ao SeaTalk e aplicações em Google Apps Script que levam os indicadores de People, HSE, Planning, PCP e da operação logística a quem decide. Também oriento o time tecnicamente, organizo as demandas e desenvolvo as pessoas com 1:1s e mentoria.\n\nMinha base é Analytics Engineering. Na DUX Company, arquitetei e implementei as camadas Gold e Diamond do Data Lakehouse com dbt, BigQuery e CI/CD, atendendo FP&A, crédito e cobrança, logística, S&OP, controladoria e CX. Trabalho com modelagem dimensional, SCD Tipo 2, contratos de dados, semantic layer e Write-Audit-Publish, para que nenhum número chegue ao negócio sem passar por testes.\n\nNa IA generativa, construo do zero agentes e aplicações RAG que estão no ar: busca híbrida com pgvector, chamada de ferramentas, Texto-para-SQL e respostas com a fonte citada, com a acurácia medida por avaliação automatizada, usando LangGraph, LangChain e Google Gemini. Os projetos deste portfólio mostram como eu trabalho, do pipeline ao deploy, com o código aberto no GitHub. São mais de 6 anos entre gestão de operação e dados, em empresas como Shopee, Vale, Saúde Petrobras e DUX Company.",
    social: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/marcell-felipe-de-paula-oliveira-219525199/" },
      { label: "GitHub", url: "https://github.com/Pantercode/" }
    ],
    // Contato direto: aparece numa linha abaixo das redes sociais e no rodapé.
    contact: { whatsapp: "https://wa.me/553182602142?s=t" },
    skillsImage: "img/biografia-1.jpg",
    skillGroups: [
      // Só o que aparece em projeto do portfólio ou na trajetória profissional: cada item tem um exemplo para mostrar na entrevista.
      { h: "Analytics Engineering", items: ["dbt", "Modelagem Dimensional (Kimball)", "Star Schema", "SCD Tipo 2", "Arquitetura Medalhão", "Semantic Layer (MetricFlow)", "Data Contracts", "Data Quality", "Great Expectations", "Write-Audit-Publish"] },
      { h: "IA Generativa, LLM e RAG", items: ["Agentes de IA", "RAG", "Busca híbrida", "pgvector", "LangGraph", "LangChain", "Google Gemini", "Claude", "Function Calling", "Texto-para-SQL", "MCP", "Pydantic"] },
      { h: "Engenharia de Dados e Orquestração", items: ["ETL / ELT", "PySpark", "Databricks", "Delta Lake", "Apache Airflow", "Prefect", "Apache Beam", "Kafka", "Docker", "Git", "GitHub Actions", "CI/CD"] },
      { h: "Bancos e Data Warehouses", items: ["BigQuery", "Snowflake", "DuckDB", "PostgreSQL", "SQL Server", "Oracle", "Presto / Trino", "Supabase", "Parquet"] },
      { h: "Linguagens e Python", items: ["SQL", "Python", "Pandas", "NumPy", "Scikit-learn", "Plotly", "Plotly Dash", "Streamlit", "FastAPI", "Jupyter"] },
      { h: "Análise de Dados, BI e Visualização", items: ["Power BI", "DAX", "Power Query", "Excel", "Looker Studio", "Metabase", "GoodData", "MicroStrategy", "Google Analytics"] },
      { h: "Cloud", items: ["Google Cloud", "Cloud Storage", "Microsoft Azure", "Render", "Vercel"] },
      { h: "Automação e Low-code", items: ["RPA", "Power Automate", "Google Apps Script", "Google AppSheet", "Power Apps", "clasp"] },
      { h: "Web", items: ["HTML", "CSS", "JavaScript", "D3.js"] }
    ],
    get skills() { return this.skillGroups.flatMap(g => g.items); }
  },

  career: [
    { company: "Shopee", role: "Supervisor de Dados", period: "ago/2026 – atual", place: "Contagem, MG",
      text: "Contratado para liderar a área técnica de dados do SOC MG4 (estrutura COP), responsável pela liderança do time de dados e pela inteligência analítica de People, HSE, Planning, PCP e Operação Logística (Inbound, Esteiras/Sorting e Outbound). Oriento o time tecnicamente, defino a política de gestão de demandas e desenvolvo as pessoas com 1:1s estruturados e mentoria.",
      stack: ["DataSuite", "Presto SQL", "Python", "Google Apps Script", "SeaTalk"] },
    { company: "DUX Company", role: "Analista de BI | Analytics Engineer", period: "set/2024 – ago/2026", place: "Remoto",
      text: "Arquitetura das camadas Gold e Diamond do Data Lakehouse com dbt e CI/CD, suportando FP&A, Crédito e Cobrança, Logística, S&OP, Contabilidade e Controladoria, Custos e CX.",
      stack: ["dbt", "BigQuery", "PySpark", "Databricks", "Power BI", "Looker Studio"] },
    { company: "Neobpo", role: "Analista de BI (Analytics Engineer)", period: "jul/2024 – set/2024", place: "Remoto",
      text: "Projetos de dados para clientes corporativos como Bunge, Audi, Record e Simplic: modelagem SQL integrada ao Databricks, automações em Python e painéis em Power BI.",
      stack: ["SQL", "Databricks", "Python", "Power BI"] },
    { company: "Saúde Petrobras", role: "Analista de Dados de Saúde Pleno", period: "jan/2024 – ago/2024", place: "Remoto",
      text: "Health Analytics: normalização de dados hospitalares, processamento com PySpark, KPIs de saúde em Power BI e modelos de machine learning em Python.",
      stack: ["PySpark", "Power BI", "Python", "Scikit-learn"] },
    { company: "Vale", role: "Especialista de Dados II", period: "abr/2023 – set/2023", place: "Nova Lima, MG",
      text: "Analytics em projetos de reestruturação: PySpark e Databricks, KPIs estratégicos em Power BI e automações com Power Apps, Power Automate e VBA.",
      stack: ["PySpark", "Databricks", "Power BI", "Power Platform"] },
    { company: "Linkmetric", role: "Analista de Dados", period: "jan/2023 – mai/2023", place: "Remoto",
      text: "ETL em PL-SQL, T-SQL e Python, marketing analytics com Google Analytics e dashboards em Power BI, Looker, Tableau e MicroStrategy.",
      stack: ["SQL", "Python", "Google Analytics", "Power BI"] },
    { company: "BlueShift Brasil", role: "Analista de Dados I", period: "jun/2022 – mar/2023", place: "Remoto",
      text: "Plataforma de gestão de reclamações com Azure Functions, CosmosDB, Docker, Kubernetes e Power Platform; soluções ponta a ponta para varejo.",
      stack: ["Azure", "CosmosDB", "Docker", "Power BI"] },
    { company: "RD Saúde", role: "Supervisor de Loja", period: "out/2020 – jun/2022", place: "Ipatinga, MG",
      text: "Gestão da filial: liderança de equipe, metas comerciais, gestão financeira e conformidade fiscal, com acompanhamento por indicadores.",
      stack: ["Liderança", "Gestão por indicadores"] }
  ],

  ai: {
    name: "Marcell.AI",
    greeting: "Oi! Sou o assistente do portfólio do Marcell. Posso explicar qualquer projeto, a stack que ele usa ou a trajetória dele. O que você quer saber?",
    suggestions: ["Quais projetos usam IA generativa?", "Quais idiomas ele fala?", "Me mostra um dashboard de Power BI", "Resuma a trajetória do Marcell"]
  },

  certifications: [
    { name: "dbt Fundamentals", issuer: "dbt Labs" },
    { name: "Databricks Lakehouse", issuer: "Databricks", img: "img/biografia-8.jpg" },
    { name: "Power BI Specialist" },
    { name: "PL-900", issuer: "Microsoft", img: "img/biografia-2.jpg" },
    { name: "DP-900", issuer: "Microsoft", img: "img/biografia-3.jpg" },
    { name: "AZ-900", issuer: "Microsoft", img: "img/biografia-4.jpg" },
    { name: "Scrum", issuer: "CertiProf", img: "img/biografia-5.jpg" },
    { name: "Business Intelligence", issuer: "CertiProf", img: "img/biografia-6.jpg" },
    { name: "Lean Six Sigma", issuer: "CertiProf", img: "img/biografia-7.jpg" },
    { name: "Google Analytics", issuer: "Google", img: "img/biografia-9.jpg" }
  ],

  education: [
    { degree: "Tecnólogo em Arquitetura de Dados", school: "UNOPAR · Universidade Norte do Paraná", period: "2022 – 2024" },
    { degree: "Executive MBA em Business Intelligence, Big Data, Analytics e Ciência de Dados", school: "Anhanguera Educacional", period: "2023 – 2024" },
    { degree: "Executive MBA em Análise de Dados", school: "Anhanguera Educacional", period: "2023 – 2024" },
    { degree: "Bacharelado em Administração", school: "Instituto Federal do Sudeste de Minas Gerais", period: "2018 – 2022" }
  ],

  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Profissional · em curso na Cultura Inglesa" },
    { name: "Espanhol", level: "Básico" }
  ],

  courses: [
    { name: "Formação em Engenharia de Analytics", detail: "Indicium AI · 2025", kind: "IND" },
    { name: "Formação em AI Engineering · Partes 1 e 2", detail: "Indicium AI · 2025 – 2026", kind: "IND" },
    { name: "Xperium Power BI · Trilha Express", detail: "Trilha 1 · Power BI Fundamentals", url: DRIVE("1LEW-XuG6qz8kLv1rJj-G37D6zHwX_pM6"), kind: "PDF" },
    { name: "Excel Expert", detail: "Certificado", url: DRIVE("1LiZeT4yVqPE0kAXIDlai_m7ZHwCvAQ3m"), kind: "PDF" },
    { name: "Xperium Power BI · Trilha Completa", detail: "Curso Completo de Power BI", url: DRIVE("1q_pBMf7f0yVimiXypDLpppZO3xLQQfiz"), kind: "PDF" },
    { name: "MySQL · Trilha Completa", detail: "Formação SQL com MySQL Server da Oracle · Alura", url: "https://cursos.alura.com.br/degree/certificate/4f8eacf5-4f49-473d-b107-3efc07273b26", kind: "Alura", img: "img/biografia-10.jpg" },
    { name: "SQL Server · Trilha Completa", detail: "Formação SQL com Microsoft SQL Server 2017 · Alura", url: "https://cursos.alura.com.br/degree/certificate/831bac9a-adbc-42b7-a7d7-3608bb203162", kind: "Alura", img: "img/biografia-11.jpg" },
    { name: "Python · Trilha Completa", detail: "Formação Aprenda a programar em Python com Orientação a Objetos · Alura", url: "https://cursos.alura.com.br/degree/certificate/70ef1435-e4d9-4926-818f-5388525d19c8", kind: "Alura", img: "img/biografia-12.jpg" }
  ],

  categories: [
    { id: "powerbi", label: "Power BI", icon: "chart" },
    { id: "python", label: "Python", icon: "code" },
    { id: "databricks", label: "Databricks", icon: "bricks" },
    { id: "kafka", label: "Kafka · Streaming", icon: "flow" },
    { id: "beam", label: "Apache Beam", icon: "pipe" },
    { id: "iot", label: "IoT", icon: "chip" },
    { id: "web", label: "Aplicações Web", icon: "globe" },
    { id: "visao", label: "Visão Computacional", icon: "eye" },
    { id: "sql", label: "SQL", icon: "db" },
    { id: "appscript", label: "Agentes de IA · Apps Script", icon: "spark" },
    { id: "langchain", label: "LangChain · JS · Gemini", icon: "spark" },
    { id: "dbt", label: "dbt Core", icon: "layers" },
    { id: "looker", label: "Looker Studio", icon: "chart" },
    { id: "metabase", label: "Metabase", icon: "chart" },
    /* sem botão próprio: os projetos dela aparecem no filtro "Agentes IA · Python · JavaScript" */
    { id: "agentes-py-js", label: "Agentes IA · Python · JavaScript", icon: "spark", hidden: true }
  ],

  // Abrem primeiro no explorador, nesta ordem: Analytics Engineering e engenharia, depois IA com RAG.
  featured: ["soc-flow", "dbt-finance-planning","museus-brasil", "etl-kafka", "bikes-lakehouse", "raiz-rag", "altivo"],

  projects: [
    /* ===================== POWER BI ===================== */
    {
      id: "crime-mg", cat: "powerbi", title: "Crime em Minas Gerais",
      summary: "Painel de segurança pública de Minas Gerais com 12 anos de ocorrências captadas da API pública da CGE-MG: estupros, homicídios, roubos e sequestros, tentados e consumados. Medidas DAX comparam ano a ano e mês a mês e calculam médias diárias, mensais e anuais por município.",
      stack: ["Power BI", "API pública", "DAX"],
      embed: { type: "powerbi", url: PB("eyJrIjoiMTA4MGI5MDgtNzg5ZS00ODRkLTk3Y2EtYzA3OGNlMmFhMzViIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      links: [{ label: "Fonte dos dados (CGE-MG)", url: "https://homologa.cge.mg.gov.br/dataset/crimes-violentos" }],
      sections: [
        { h: "1. Registros", p: ["Realizamos o levantamento do total de boletins de ocorrência por cidade, conduzindo análises diárias, mensais e anuais. Além disso, fizemos um comparativo entre o ano atual e o ano anterior, relacionando os dados mês a mês."] },
        { h: "2. Estupros", p: ["Realizamos uma análise abrangente dos casos de estupro, incluindo tanto as tentativas quanto os atos consumados. Esta análise detalhada abrange todas as possíveis formas do crime de estupro. Os dados foram examinados anualmente e também desagregados por cidade, proporcionando uma visão ampla e detalhada desses incidentes."] },
        { h: "3. Homicídios", p: ["Nesta seção, analisamos a quantidade de homicídios tentados e consumados. Realizamos comparações diárias, mensais e anuais, desagregando os dados por município para obter um entendimento mais detalhado desses eventos."] },
        { h: "4. Sequestros", p: ["Neste segmento, conduzimos uma análise detalhada e um acompanhamento anual dos casos de sequestros tentados. Esta análise inclui uma média diária, mensal e anual por município, bem como uma desagregação dos dados por cidade, para oferecer uma visão mais completa sobre a incidência de sequestros."] },
        { h: "5. Roubos", p: ["Realizamos um levantamento detalhado de roubos, tanto tentados quanto consumados. A análise engloba dados anuais, mensais e trimestrais, incluindo também a percentagem e a média de roubos. Este estudo oferece um panorama abrangente sobre a incidência desses crimes."] },
        { h: "6. Geral", p: ["Por fim, realizamos uma análise geral englobando todos os tipos de crimes, relacionados à quantidade total de ocorrências. Esta análise permite examinar o total, o valor máximo, e a média percentual dos crimes, com dados detalhados diariamente, mensalmente e anualmente."] }
      ]
    },
    {
      id: "ambev", cat: "powerbi", title: "Análise Financeira AMBEV",
      summary: "DRE da Ambev de 2017 a 2019 reconstruída a partir das demonstrações públicas de Relações com Investidores: receita, CMV, resultado bruto, despesas operacionais, EBIT, resultado financeiro e impostos. Inclui um simulador de cenários em DAX que aplica variações percentuais em receita, custo e despesa e mostra o impacto na margem e no EBIT.",
      stack: ["Power BI", "DAX", "Finanças"],
      embed: { type: "powerbi", url: PB("eyJrIjoiZjU4YzI5NmItMDEzZi00NzZkLTlmYjMtNWM2Njc5NWJkZmJhIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      links: [{ label: "Relatórios AMBEV (RI)", url: "https://ri.ambev.com.br/relatorios-publicacoes/divulgacao-de-resultados/" }],
      sections: [
        { h: "1. DRE (Demonstrativo de Resultados do Exercício)",
          p: ["Para melhorar a análise dos dados da Demonstração do Resultado do Exercício (DRE) para os anos de 2017, 2018 e 2019, é importante começar pela categorização correta das receitas e despesas. Aqui está uma forma estruturada de abordar a análise com base nos itens listados:"],
          ul: [
            "<b>Receita de Venda de Bens e/ou Serviços:</b> Analisar as tendências de vendas ao longo dos três anos e identificar qualquer padrão de crescimento ou declínio.",
            "<b>Custo dos Bens e/ou Serviços Vendidos:</b> Avaliar como os custos estão evoluindo em relação às vendas e calcular a margem bruta.",
            "<b>Resultado Bruto:</b> Derivar o resultado bruto subtraindo o custo dos bens/serviços vendidos da receita total de vendas.",
            "<b>Despesas/Receitas Operacionais:</b> Incluir itens como Despesas com Vendas, Despesas Gerais e Administrativas, entre outros, para calcular o lucro operacional.",
            "<b>Outras Receitas e Despesas Operacionais:</b> Considerar efeitos não recorrentes ou extraordinários.",
            "<b>Perdas pela Não Recuperabilidade de Ativos:</b> Identificar quaisquer baixas de ativos que possam ter impactado os resultados.",
            "<b>Resultado de Equivalência Patrimonial:</b> Se aplicável, analisar contribuições de investimentos em outras empresas.",
            "<b>Resultado Antes do Resultado Financeiro e dos Tributos:</b> Sumarizar o resultado operacional antes das despesas financeiras e impostos.",
            "<b>Resultado Financeiro:</b> Deduzir as Despesas Financeiras das Receitas Financeiras para entender o impacto das atividades financeiras.",
            "<b>Resultado Antes dos Tributos sobre o Lucro:</b> Apurar o lucro antes de considerar os impostos.",
            "<b>Imposto de Renda e Contribuição Social sobre o Lucro Corrente:</b> Calcular o efeito dos impostos sobre o lucro."
          ] },
        { h: "2. Simulador Financeiro", p: ["Nesta etapa, foi criado um simulador onde o usuário pode fazer suas comparações devidas. O simulador também oferece a possibilidade de ajustar parâmetros para simulação dos resultados baseados em mudanças percentuais na receita, custo e despesas. Além disso, variações entre os resultados reais e simulados são apresentadas, com destaques para o aumento na receita (var Receita), a redução nos custos (var Custo), aumento na margem (var Margem) e nas despesas (var Despesa), culminando em um aumento no EBIT (var EBIT)."] }
      ]
    },
    {
      id: "israel-palestina", cat: "powerbi", title: "Conflito Israel e Palestina",
      summary: "Análise das fatalidades do conflito Israel e Palestina a partir de um dataset público do Kaggle: vítimas por nacionalidade, faixa etária (coluna calculada em padrão internacional), gênero, distrito, tipo de munição e tipo de lesão, com filtros cruzados e evolução diária, mensal e anual.",
      stack: ["Power BI", "Kaggle", "DAX"],
      embed: { type: "powerbi", url: PB("eyJrIjoiNTk5NjIyM2QtMGU5YS00YjBiLTgzN2YtMGI3YTk0MjIxNTBlIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      links: [{ label: "Dataset no Kaggle", url: "https://www.kaggle.com/datasets/willianoliveiragibin/fatalities-in-the-israeli-palestinian" }],
      sections: [
        { h: "1. Fatalidades", p: ["Conduzi uma análise minuciosa das fatalidades, abordando diferentes perspectivas, incluindo a nacionalidade das vítimas, o total de fatalidades em níveis diários, mensais e anuais. Além disso, implementei diversos filtros que permitem a análise detalhada com base em critérios como o tipo de munição envolvida, a localização de residência das vítimas, os distritos afetados, o tipo de lesão sofrida e o ano correspondente.", "Essa abordagem multidimensional da análise dos dados visa proporcionar uma visão abrangente das fatalidades no contexto do conflito, permitindo-nos identificar padrões, correlações e tendências significativas que podem contribuir para uma compreensão mais profunda das implicações humanas dessa situação."] },
        { h: "2. Faixa etária", p: ["Nesta etapa, foi criada uma coluna calculada que transforma as idades em faixas etárias, seguindo padrões internacionais reconhecidos. Essa coluna permite uma análise mais aprofundada, facilitando a filtragem e a análise das fatalidades com base em região geográfica, faixa etária, percentual por faixa etária, percentual por gênero, tipo de munição utilizada, cidadania das vítimas e o tipo de lesão que resultou na fatalidade.", "Essa abordagem enriquecida da análise dos dados possibilita uma compreensão mais detalhada das características das vítimas e dos eventos relacionados às fatalidades. Ela contribui para uma visão mais completa e contextualizada do impacto humano do conflito, o que pode ser fundamental para a avaliação de suas implicações e a busca por soluções apropriadas."] },
        { h: "3. Distritos", p: ["Nessa análise, concentramos nosso estudo nas fatalidades ocorridas em diferentes distritos, com um foco específico na nacionalidade das pessoas que sofreram as fatalidades. Utilizamos filtros que nos permitem identificar os responsáveis pelas fatalidades, sejam eles grupos radicais ou forças militares de Israel. Além disso, devido ao grande número de óbitos em um curto espaço de tempo, uma parcela significativa desses casos foi categorizada como \"não informado\".", "Após uma análise detalhada das origens dos nomes, foi possível determinar que cerca de 85% das fatalidades estão relacionadas à origem palestina. Também implementamos filtros para distinguir se os números de fatalidades estão associados a grupos hostis, ou seja, se são causados por radicais. Além disso, é possível filtrar os dados por ano, o que permite uma análise temporal das fatalidades ao longo do conflito.", "Essa análise oferece uma visão abrangente e estruturada das fatalidades, permitindo identificar tendências, padrões e informações relevantes que contribuem para a compreensão do impacto humano desse conflito complexo."] }
      ]
    },
    {
      id: "polos", cat: "powerbi", title: "Performance de Clientes e Faturamento dos Polos",
      summary: "Painel de performance comercial de polos de ensino: pagamentos e cadastros por semana, mês e ano; conversão por UF, polo, cidade, canal de vendas e forma de ingresso; inadimplência de boletos e tempo médio entre o cadastro e o pagamento.",
      stack: ["Power BI", "Excel", "DAX"],
      embed: { type: "powerbi", url: PB("eyJrIjoiNDM2ZTA0NDUtM2RkMy00MTIxLWJjZmQtZGI0OGEzYjg0ZmM3IiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      sections: [
        { h: "1. Pagamentos e Cadastros", p: ["Realizei um levantamento detalhado dos pagamentos, analisando-os em bases semanais, mensais e anuais. Esta análise levou em consideração fatores como o estado (UF), o polo de ensino, a cidade, o canal de vendas utilizado, a forma de ingresso na faculdade e o valor da conversão."] },
        { h: "2. Alunos por Análises", p: ["Perfil da base de alunos: total por gênero, boletos vencidos e em atraso, conversão por gênero e cadastros e pagamentos segmentados por estado."] },
        { h: "3. Semanas e Polos", p: ["Analisei os cadastros semanais, o tempo médio de pagamento de boletos e a duração entre o cadastro e o pagamento em dias."] }
      ]
    },
    {
      id: "faturamento-clientes", cat: "powerbi", title: "Análise de Faturamento e Clientes",
      summary: "Painel de faturamento e base de clientes de um provedor de internet em quatro páginas: faturamento e margem por plano e cidade, evolução da base, churn voluntário e involuntário, curva ABC de cidades pelo princípio de Pareto e funil de perdas.",
      stack: ["Power BI", "Excel", "Pareto / ABC"],
      embed: { type: "powerbi", url: PB("eyJrIjoiMDU3OTMwYTMtNDFlMy00YjVjLWI2NzAtZDcwNTM2NmJlYTcxIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      sections: [
        { h: "1. Faturamento", p: ["Nesta análise, avalio o faturamento ao longo do tempo, por mês e cidade. Além disso, examino a margem das vendas e o faturamento de acordo com diferentes planos, destacando também a performance por cidade."] },
        { h: "2. Clientes", p: ["Nesta análise, avalio a evolução de clientes em bases anual, mensal, trimestral e diária. Destaco o percentual de perdas voluntárias, quando um cliente opta por abandonar o plano de internet em um período de 1 ano, e as perdas involuntárias, resultantes de insatisfações como atendimento inadequado ou interrupção do plano devido a falta de pagamento."] },
        { h: "3. Pareto", p: ["Nesta análise, utilizo o método de Pareto para ranquear as cidades conforme a categorização ABC, baseando-me no faturamento gerado por cada uma. Além disso, examino os clientes específicos que têm uma contribuição significativa nas vendas."] },
        { h: "4. Funil", p: ["Nesta seção, examino as perdas categorizadas por mês, cidade e ano."] }
      ]
    },
    {
      id: "ecommerce", cat: "powerbi", title: "Análise E-commerce",
      summary: "Painel de vendas de e-commerce com dados públicos do Kaggle: evolução do faturamento por categoria, ranking por cidade e por vendedor, margem comparada ao mês anterior e análise de frete por país, região e categoria.",
      stack: ["Power BI", "Kaggle", "DAX"],
      embed: { type: "powerbi", url: PB("eyJrIjoiYmNkZjAwNjgtNGRiMi00MmU3LTlkMzctNGYwMjU4ZDcxOWMwIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      sections: [
        { h: "1. Evolução de Vendas", p: ["Analisamos a evolução do faturamento por categoria, avaliamos as tendências ao longo do tempo e ranqueamos as vendas por cidade e por vendedor. Além disso, examino a percentagem da margem, comparando o valor atual ao valor do mês anterior."] },
        { h: "2. Frete", p: ["Nesta seção, conduzo uma análise do frete segmentado por país, com opções de filtro por mês, categoria do produto, cidade e região. Além disso, realizo uma análise exploratória focada nos maiores valores de frete."] }
      ]
    },
    {
      id: "covid-pbi", cat: "powerbi", title: "Análise de SARS-CoV-2 (Covid-19)",
      summary: "Painel de séries temporais da Covid-19 com dados públicos: óbitos e casos por país e por mês, letalidade (óbitos sobre casos), casos acumulados e um ranking interativo da evolução da doença em cada país.",
      stack: ["Power BI", "Kaggle", "Séries temporais"],
      embed: { type: "powerbi", url: PB("eyJrIjoiMDJiMTAzMGQtMzVjMy00OWIzLTg2MGYtMTU4ZjI2ZGY5NTYxIiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      sections: [
        { h: "1. Mortes", p: ["Nesta etapa, avalio as fatalidades por mês e por país ao longo do tempo. Faço uma comparação entre as fatalidades e a quantidade de casos, além de acompanhar a proporção de mortes em relação ao total de casos."] },
        { h: "2. KPI", p: ["Aqui temos uma análise da evolução dos casos, alicerçada em tabelas com dados temporais sobre a evolução da Covid, além de fazer uma comparação dos casos acumulados."] },
        { h: "3. Casos", p: ["Aqui temos um ranking interativo que nos permite acompanhar a real evolução de como a doença avançou em cada país ao longo do tempo."] }
      ]
    },
    {
      id: "bebidas", cat: "powerbi", title: "Bebidas ao e pelo Mundo",
      summary: "Painel do consumo mundial de álcool por país, com dados públicos do Kaggle: destilados, vinhos e cervejas em valores absolutos e percentuais, incluindo os países com restrição religiosa ao consumo e a bebida típica de cada um.",
      stack: ["Power BI", "Kaggle", "DAX"],
      embed: { type: "powerbi", url: PB("eyJrIjoiZTdhZWNhMmYtMTk5Mi00Y2RhLWE5NGEtZjI4YWQ3NDk0NGM5IiwidCI6ImUzMTEwYjIyLTMyMGEtNGVkNy1hNzcxLWFhZWQ1ZWRmYTE4NCJ9") },
      sections: [
        { h: "1. Bebidas alcoólicas", p: ["Nesta etapa, quantifico o consumo de diferentes tipos de bebidas, como destilados, vinhos, cervejas e chopp, e também avalio o consumo geral de álcool no mundo."] },
        { h: "2. Análise Percentual e Total", p: ["Aqui avalio o total absoluto e também os valores percentuais de cada país."] }
      ]
    },

    /* ===================== METABASE ===================== */
    {
      id: "comexstat", cat: "metabase", title: "Análise Integrada das Importações Brasileiras via API do ComexStat",
      summary: "Pipeline de comércio exterior com dados oficiais: extração em Python da API do ComexStat (importações por município, produto, país de origem, valor FOB, quantidade e modal), carga normalizada em PostgreSQL e dashboards no Metabase com evolução anual, top 10 países e municípios e participação por modal de transporte.",
      stack: ["Python", "API ComexStat", "PostgreSQL", "Metabase"],
      embed: { type: "pdf", url: DRIVE_EMBED("1Z_h15d6QDDtUj629ELlwLvLL_QYEHgAr") },
      links: [
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/comex_pipeline_metabasw/tree/main" },
        { label: "PDF do projeto", url: DRIVE("1Z_h15d6QDDtUj629ELlwLvLL_QYEHgAr") }
      ],
      sections: [
        { h: "Etapas do Processo", ol: [
          "<b>Extração dos Dados via API:</b> Foram utilizados scripts em Python para acessar a API do ComexStat, coletando dados detalhados sobre importações e exportações por município, produto, valor FOB, quantidade e modal de transporte.",
          "<b>Armazenamento em Banco de Dados:</b> Os dados extraídos foram transformados e normalizados antes de serem inseridos em um banco de dados PostgreSQL, permitindo consultas eficientes e integração com ferramentas analíticas.",
          "<b>Análise com Metabase:</b> O banco foi conectado ao Metabase, onde visualizações e dashboards foram desenvolvidos para facilitar a interpretação dos dados. Cada gráfico foi pensado para fornecer insights estratégicos sobre o comércio exterior brasileiro."
        ] },
        { h: "Valor FOB Total Importado por Ano", ul: ["Visualiza a evolução do valor total das importações brasileiras ao longo dos anos.", "Permite identificar tendências macroeconômicas e impactos de políticas comerciais.", "Destaca anos de crescimento ou queda expressiva nas importações."] },
        { h: "Quantidade de Produtos Importados por Ano", ul: ["Exibe a quantidade total de produtos importados anualmente.", "Ajuda a entender o volume físico das importações, independente do valor monetário.", "É útil para observar mudanças no consumo e na dependência de insumos."] },
        { h: "Principais Países de Origem das Importações (Top 10)", ul: ["Mostra os dez países que mais exportaram para o Brasil no período analisado.", "Permite visualizar a concentração das importações por país de origem.", "É essencial para avaliar a dependência comercial com determinadas nações."] },
        { h: "Participação por Modal de Transporte nas Importações", ul: ["Indica a porcentagem de uso de cada modal logístico (marítimo, aéreo, rodoviário etc.).", "Ajuda a entender a infraestrutura predominante nas importações.", "Revela a importância do transporte marítimo no comércio internacional brasileiro."] },
        { h: "Municípios que Mais Importam (Top 10)", ul: ["Aponta os municípios brasileiros com maior volume de importação em valor FOB.", "Facilita a identificação de polos logísticos e industriais estratégicos no país.", "É útil para decisões de investimento em infraestrutura e comércio exterior."] }
      ]
    },

    /* ===================== PYTHON ===================== */
    {
      id: "pop-carceraria", cat: "python", title: "População Carcerária de Minas Gerais",
      summary: "Análise exploratória em Python da população carcerária de Minas Gerais: limpeza e tipagem dos dados, estatística descritiva, distribuição de detentos por penitenciária e cidade e série temporal interativa em Plotly, com a leitura de cada gráfico escrita para um público não técnico.",
      stack: ["Python", "Jupyter", "Pandas", "Plotly"],
      embed: { type: "pdf", url: DRIVE_EMBED("1XgbSMIFJ-nnbhLL4xVbr0v6kl3B_W58K") },
      links: [{ label: "PDF gerado do Jupyter Notebook", url: DRIVE("1XgbSMIFJ-nnbhLL4xVbr0v6kl3B_W58K") }],
      sections: [
        { ul: [
          "<b>Aquisição e Limpeza de Dados:</b> Inicialmente, adquirimos dados de fonte confiável, garantindo sua relevância e precisão. Esses dados são então limpos para remover quaisquer inconsistências ou valores ausentes, preparando-os para análise.",
          "<b>Visão Geral dos Dados:</b> Apresentamos o primeiro vislumbre dos dados através de uma tabela bem estruturada, fornecendo um instantâneo das diversas colunas como 'Penitenciaria' (Penitenciária), 'Cidade' (Cidade), 'Detentos' (Detidos), e outras, que incluem contagens e dados categóricos.",
          "<b>Insights iniciais:</b> estatísticas básicas são fornecidas para resumir as tendências centrais, dispersão e formato da distribuição do conjunto de dados. Estes incluem medidas como média, mediana e desvio padrão, que fornecem uma compreensão inicial dos dados.",
          "<b>Análise detalhada:</b> nos aprofundamos nos dados gerando representações visuais.",
          "<b>Histogramas:</b> Estes gráficos mostram a distribuição de frequência de detidos em diferentes penitenciárias, ilustrando as instalações mais e menos povoadas.",
          "<b>Gráficos de barras:</b> Esses gráficos comparam o número de detidos em diversas cidades, destacando áreas com maior concentração da população carcerária.",
          "<b>Análise de série temporal:</b> um gráfico de linhas com um controle deslizante de intervalo fornece uma visão dinâmica da tendência populacional ao longo do tempo, permitindo uma análise temporal dos dados.",
          "<b>Conclusão:</b> Cada visualização é acompanhada por uma interpretação concisa, chamando a atenção para descobertas importantes, como picos populacionais ou anomalias."
        ] },
        { p: ["Este caderno foi projetado para ser acessível a um público amplo, com visualizações e explicações claras que não requerem formação técnica para serem compreendidas. O objetivo é informar decisões políticas, alocação de recursos e conscientização pública sobre o sistema prisional em Minas Gerais."] }
      ]
    },
    {
      id: "violencia-mulher", cat: "python", title: "Violência Contra a Mulher",
      summary: "Pipeline sobre violência contra a mulher em Minas Gerais de 2013 a 2023: ETL em PySpark de 10 arquivos CSV, modelo estrela com dimensões de calendário, município e fatalidade, gravação em Parquet no Google Cloud Storage, carga no BigQuery e análise no Power BI.",
      stack: ["PySpark", "Star Schema", "Parquet", "Cloud Storage", "BigQuery", "Power BI"],
      embed: { type: "pdf", url: DRIVE_EMBED("1rJGmepLhhKq6vudcHYZl5hGl3mf3y_y1") },
      links: [{ label: "PDF gerado do Jupyter Notebook", url: DRIVE("1rJGmepLhhKq6vudcHYZl5hGl3mf3y_y1") }],
      sections: [
        { p: ["O ETL em PySpark lê os 10 arquivos CSV e os unifica numa única base, remove registros nulos ou em branco, padroniza os nomes das colunas e converte a contagem de vítimas de texto para inteiro. Em seguida monta o modelo estrela (dimensões Calendário, Município e Fatalidade), grava as tabelas em Parquet no Google Cloud Storage e carrega no BigQuery, de onde o Power BI consome."] }
      ],
      images: [
        { src: "img/python-0.jpg", cap: "Tabelas em formato Parquet armazenadas no bucket do Cloud Storage" },
        { src: "img/python-1.jpg", cap: "Tabelas criadas no BigQuery a partir do bucket" },
        { src: "img/python-2.jpg", cap: "Processo estrutural de como o projeto foi realizado" }
      ]
    },
    {
      id: "pyspark-cotacoes", cat: "python", title: "Cotações da Bolsa · Pipeline PySpark com Airflow e Docker",
      subtitle: "Carga incremental com validação, quarentena e reprocessamento só do que deu erro",
      summary: "Pipeline em PySpark orquestrado pelo Apache Airflow que busca cotações diárias de ações (IBM, AAPL, MSFT) na API da Alpha Vantage e grava em camadas raw → staging → intermediate → marts, tudo rodando em Docker. A carga é incremental: só processa o que é novo ou o que deu erro em execução anterior. Dado já validado não é reprocessado nem regravado, e registro inválido vai para quarentena com o motivo.",
      stack: ["PySpark 4.0", "Apache Airflow 3.1", "Docker", "Docker Compose", "Python 3.12", "Java 17", "API Alpha Vantage", "Parquet", "pytest", "Requests"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/start_to_end_pyspark" }],
      sections: [
        { h: "Arquitetura da Solução", pre: "API Alpha Vantage\n      │\n      ▼\nraw          JSON como veio da API (nunca é alterado)\n      │\n      ▼\nstaging      tabela tipada, uma linha por ação/dia\n      │\n      ▼\nintermediate validação ─┬─ válidos   → int_cotacoes_validadas\n                        ├─ inválidos → int_quarentena (com o motivo)\n                        └─ status    → controle_processamento\n      │\n      ▼\nmarts        mart_cotacoes_diarias · mart_resumo_mensal\n\nDAG no Airflow: raw >> staging >> intermediate >> marts" },
        { h: "Camadas e Tabelas", ul: [
          "<b>raw:</b> resposta da API como veio, particionada por <code>run_id</code>. Nunca é alterada.",
          "<b>staging · stg_cotacoes_diarias:</b> uma linha por ação/dia, já tipada. Valor que não converte vira null.",
          "<b>intermediate · int_cotacoes_validadas:</b> só os registros aprovados na validação, particionados por ação e data do pregão.",
          "<b>intermediate · int_quarentena:</b> registros reprovados com a lista de erros.",
          "<b>controle · controle_processamento:</b> status OK/ERRO de cada ação/dia em cada execução.",
          "<b>marts · mart_cotacoes_diarias:</b> retorno diário %, amplitude % e médias móveis de 5 e 20 dias.",
          "<b>marts · mart_resumo_mensal:</b> abertura, fechamento, máxima, mínima, volume e variação do mês.",
          "Todas as tabelas, menos o raw, são gravadas em Parquet."
        ] },
        { h: "Lógica Incremental", p: ["Usa o <code>partitionOverwriteMode = dynamic</code> do Spark: o overwrite só substitui as partições presentes no DataFrame gravado."], ol: [
          "Lê a staging da execução atual.",
          "Lê o controle e pega o último status de cada ação/dia.",
          "Remove tudo que já está OK com um <code>left_anti join</code>. Sobram só os dias novos e os que deram ERRO antes.",
          "Aplica as regras de validação no que sobrou.",
          "Grava os válidos sobrescrevendo só as partições deles, os inválidos na quarentena e o status de todos no controle."
        ] },
        { h: "Qualidade de Dados", p: ["As regras ficam num dicionário em <code>validacao.py</code>; para criar uma nova, basta adicionar uma entrada."], ul: [
          "Ação vazia, data inválida ou data no futuro.",
          "Preço nulo, não numérico ou menor ou igual a zero.",
          "Máxima menor que a mínima; abertura ou fechamento fora da faixa entre mínima e máxima.",
          "Volume nulo ou negativo e registro duplicado no mesmo dia.",
          "<b>Testado:</b> num cenário simulado, dois dias chegam errados na primeira execução e vão para a quarentena; na segunda, a fonte manda os dias corrigidos e só eles são reprocessados."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>PySpark:</b> leitura, tipagem com schema fixo, validação, carga incremental e cálculo dos indicadores com window functions (retorno, médias móveis).",
          "<b>Apache Airflow:</b> DAG com uma task por camada. Uma task com falha pode ser refeita com <i>Clear</i> sem refazer as anteriores, e reexecutar o mesmo <code>run_id</code> dá o mesmo resultado.",
          "<b>Docker e Docker Compose:</b> uma imagem com Airflow, Java 17 e PySpark; um único <code>docker compose up</code> sobe tudo.",
          "<b>pytest:</b> testes da validação e do incremental (erro seguido de correção), sem chamar a API.",
          "<b>API Alpha Vantage:</b> cotações diárias dos últimos 100 pregões, com a chave guardada em variável de ambiente."
        ] }
      ]
    },
    {
      id: "etl-kafka", cat: "kafka", title: "ETL Streaming Financeiro · Kafka, PySpark Structured Streaming e Delta Lake",
      subtitle: "Banco Central, exchanges de cripto e dados macro em tempo real, do Kafka até um modelo estrela com SCD tipo 2",
      summary: "Pipeline de dados em tempo real que coleta de 9 fontes reais (Banco Central SGS e PTAX, Coinbase, Binance, Kraken, Blockchain.com, CoinGecko, Mempool.space, World Bank, US Treasury e FRED), publica tudo no Apache Kafka e processa com PySpark Structured Streaming em arquitetura medalhão sobre Delta Lake. O gold é um modelo estrela com 3 dimensões SCD tipo 2, 6 fatos, candles OHLCV em streaming e marts analíticos, publicado num data warehouse PostgreSQL. Ingestão exactly-once, MERGE idempotente, quarentena de mensagens inválidas e checagens de qualidade de dados. Tudo sobe com um <code>docker compose up</code> e funciona offline em modo mock.",
      stack: ["Apache Kafka (KRaft)", "Kafka UI", "PySpark 3.5", "Structured Streaming", "Delta Lake 3.2", "Arquitetura Medalhão", "SCD Tipo 2", "Star Schema", "PostgreSQL 16", "Python 3.12", "WebSocket", "APIs REST", "API do Banco Central", "Docker", "Docker Compose", "pytest"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/etl_kafka" }],
      sections: [
        { h: "Arquitetura da Solução", pre: "Fontes (REST e WebSocket)\n  BCB SGS · PTAX · World Bank · US Treasury · FRED\n  Coinbase · Binance · Kraken · Blockchain.com · CoinGecko · Mempool\n      │\n      ▼\n5 produtores Python ──► Apache Kafka (KRaft) · 9 tópicos\n      │                  ref.* · macro.* · cambio.* · cripto.*\n      ▼\nBRONZE   eventos brutos do Kafka (append-only, exactly-once)\n      │\n      ▼\nSILVER   tipado · deduplicado (MERGE) ─┬─► _quarentena (com o motivo)\n      │\n      ▼\nGOLD     dimensões SCD2 · fatos · OHLCV 1 min · marts · qualidade\n      │\n      ▼\nPostgreSQL (schema dw) ──► BI / SQL" },
        { h: "Fontes e Tópicos Kafka", ul: [
          "<b>Banco Central (SGS e PTAX):</b> Selic, CDI, IPCA, IGP-M, IBC-Br e boletins de câmbio de 7 moedas.",
          "<b>Exchanges via WebSocket:</b> negócios em tempo real de BTC e ETH na Coinbase, Binance e Kraken, e transações Bitcoin não confirmadas na Blockchain.com.",
          "<b>REST polling:</b> preços e ranking de 8 criptoativos (CoinGecko), taxas do mempool (Mempool.space), PIB e inflação (World Bank), dívida pública dos EUA (US Treasury) e juros e câmbio (FRED).",
          "<b>9 tópicos</b> criados de forma idempotente, com chave, partições, retenção e contrato JSON documentados.",
          "<b>Modo mock:</b> com <code>SOURCE_MODE=mock</code> o pipeline inteiro roda sem internet."
        ] },
        { h: "Camadas do Medalhão", ul: [
          "<b>Bronze:</b> cópia fiel do Kafka (payload original + tópico, partição, offset e timestamp), particionada por tópico e data. Permite reprocessar tudo sem depender da retenção do Kafka.",
          "<b>Silver:</b> dados tipados, validados e deduplicados por chave natural com <code>MERGE</code> idempotente (o último evento vence).",
          "<b>Quarentena:</b> mensagens fora do contrato (JSON inválido, campo obrigatório nulo) ficam guardadas com o motivo. Nada é descartado em silêncio.",
          "<b>Gold:</b> modelo estrela, agregados de streaming e marts prontos para BI, publicados no PostgreSQL a cada minuto via JDBC incremental."
        ] },
        { h: "Modelo Dimensional e SCD Tipo 2", ul: [
          "<b>Dimensões SCD2:</b> <code>dim_indicador</code>, <code>dim_moeda</code> e <code>dim_criptoativo</code>, com <code>valid_from</code>, <code>valid_to</code>, <code>is_current</code> e versão. Mais <code>dim_tempo</code> (2000–2035) e <code>dim_exchange</code>.",
          "<b>6 fatos:</b> indicador econômico, cotação de câmbio, preço cripto, negociação cripto, transação BTC e mempool BTC.",
          "<b>SCD2 com um único MERGE:</b> o <i>hash_diff</i> detecta a mudança, fecha a versão antiga e abre a nova de forma atômica.",
          "<b>Lookup point-in-time:</b> cada fato se liga à versão da dimensão vigente na data do evento, com broadcast join por intervalo.",
          "<b>Demonstração ao vivo:</b> editar o catálogo de indicadores faz o produtor republicar a referência e o Spark gerar uma nova versão na dimensão em segundos."
        ] },
        { h: "PySpark em Streaming", ul: [
          "<code>readStream.format(\"kafka\")</code> com <code>subscribePattern</code> e Delta como fonte de streaming entre as camadas.",
          "<code>foreachBatch</code> + <code>DeltaTable.merge</code> para upsert idempotente.",
          "<code>withWatermark</code> + <code>window</code> + <code>min_by</code>/<code>max_by</code> para candles OHLCV de 1 minuto, e <code>dropDuplicatesWithinWatermark</code>.",
          "<code>percentile_approx</code> em streaming e window functions (<code>lag</code>, <code>rangeBetween</code>, <code>percent_rank</code>) nos marts.",
          "<code>pivot</code> para juro real e arbitragem entre exchanges; IPCA acumulado de 12 meses com <code>exp(sum(log1p(x)))</code>.",
          "<b>Manutenção:</b> <code>OPTIMIZE</code>, <code>VACUUM</code> e retenção sob demanda."
        ] },
        { h: "Marts e Qualidade de Dados", ul: [
          "<b>Marts:</b> variação de indicadores, juro real (Selic × IPCA 12m), volatilidade do câmbio, arbitragem cripto entre exchanges e resumo diário cripto.",
          "<b>Qualidade de dados:</b> regras executadas a cada 5 minutos, com o resultado gravado numa tabela própria e uma view com a última execução.",
          "<b>Testes com pytest:</b> normalizadores e parsing das APIs nos produtores; SCD2, point-in-time, quarentena, MERGE idempotente e marts no Spark."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Apache Kafka em modo KRaft:</b> broker sem ZooKeeper, com Kafka UI para inspecionar tópicos e mensagens.",
          "<b>Cluster Spark standalone:</b> master, worker e 5 aplicações (bronze, gold macro, gold cripto, analytics e publisher), cada uma com sua Spark UI.",
          "<b>Delta Lake:</b> transações ACID, MERGE e time travel no lakehouse.",
          "<b>PostgreSQL 16:</b> data warehouse de consumo com views prontas para DBeaver, Metabase ou Power BI.",
          "<b>Documentação:</b> 8 documentos (arquitetura, fontes, tópicos, modelo dimensional, SCD2, PySpark, runbook e troubleshooting) e ADRs das decisões técnicas."
        ] }
      ]
    },
    {
      id: "bikes-lakehouse", cat: "databricks", title: "Bikes Lakehouse · Rebalanceamento de Bikes Compartilhadas no Databricks",
      subtitle: "Lakeflow Declarative Pipelines, Unity Catalog, MLflow e Asset Bundles: de hora em hora, a lista de estações que vão esvaziar ou lotar",
      summary: "Projeto ponta a ponta em Databricks com dados abertos da Citi Bike (Nova York). Ingere viagens históricas (cerca de 13 milhões de linhas em 3 meses), o estado ao vivo das estações (GBFS) e o clima (Open-Meteo), processa em arquitetura medalhão com Lakeflow Declarative Pipelines (DLT) e governa tudo no Unity Catalog. Dois modelos de previsão de demanda (partidas e chegadas por estação e hora), rastreados no MLflow e versionados no UC Model Registry com champion/challenger, geram de hora em hora a lista de estações em risco de ficar vazias ou lotadas, com quantas bikes mover e a prioridade. A orquestração são 3 Lakeflow Jobs definidos como código em Databricks Asset Bundles, tudo em compute serverless.",
      stack: ["Databricks", "Unity Catalog", "Lakeflow Declarative Pipelines (DLT)", "Lakeflow Jobs", "Databricks Asset Bundles", "Auto Loader", "Delta Lake", "Liquid Clustering", "Change Data Feed", "AUTO CDC (SCD2)", "Expectations", "Feature Store", "MLflow", "UC Model Registry", "Scikit-learn", "PySpark", "Spark SQL", "Serverless", "GBFS", "Open-Meteo"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/elt_databricks_delta" }],
      sections: [
        { h: "O Problema", p: ["Todo sistema de bikes compartilhadas sofre com desbalanceamento: de manhã as estações residenciais esvaziam e as do centro lotam, e à tarde o fluxo se inverte. Caminhões de rebalanceamento custam caro, então a pergunta da operação é: <b>em quais estações devo levar ou retirar bikes agora, considerando o estado atual, a hora, o dia e o clima das próximas horas?</b>"] },
        { h: "Arquitetura da Solução", pre: "Fontes\n  GBFS ao vivo (station_status / information)\n  Citi Bike tripdata (CSV mensal)\n  Open-Meteo (histórico + previsão)\n      │  notebooks 01–03\n      ▼\nUnity Catalog · bikes_lakehouse\n  raw.landing (Volume)\n      │  Auto Loader\n      ▼\n  Lakeflow Declarative Pipeline · bikes_medallion\n    bronze ─► silver (expectations · quarentena · SCD2) ─► gold (materialized views)\n      │\n      ▼\n  ml.station_hour_features (feature table · PK + TIMESERIES)\n      │  MLflow\n      ▼\n  UC Models departures / arrivals  @champion / @challenger\n      │  spark_udf\n      ▼\n  gold.rebalancing_recommendations\n\n  ops.pipeline_event_log ◄── métricas de qualidade do pipeline" },
        { h: "Lakeflow Jobs (Workflows)", ul: [
          "<b>bikes_backfill (manual):</b> setup do UC → ingestão de viagens, clima e GBFS em paralelo → pipeline → features → treino dos dois modelos com <i>for-each</i> → scoring → relatório de qualidade.",
          "<b>bikes_live_rebalancing (de hora em hora):</b> GBFS + previsão do tempo → pipeline → recomendações, com regra de saúde para execuções acima de 30 minutos.",
          "<b>bikes_monthly_retrain (dia 15 de cada mês):</b> ingere o mês anterior, recalcula as features e retreina. Só promove o modelo se ele bater o champion atual.",
          "<b>Asset Bundles:</b> pipeline e jobs definidos como código, com targets <code>dev</code> e <code>prod</code> e deploy com <code>databricks bundle deploy</code>."
        ] },
        { h: "Pipeline Medalhão e Delta Lake", ul: [
          "<b>Bronze:</b> Auto Loader (<code>cloudFiles</code>) com ingestão incremental, evolução de schema e coluna de resgate.",
          "<b>Silver:</b> expectations (<code>expect</code>, <code>expect_all_or_drop</code>) com métricas no event log e tabela de quarentena com o motivo em <code>failed_rules</code>. Nada é descartado em silêncio.",
          "<b>SCD tipo 2:</b> <code>dim_station</code> com AUTO CDC (<code>apply_changes</code>), guardando o histórico de mudanças de capacidade e de localização das estações.",
          "<b>Gold:</b> materialized views prontas para o modelo e para um AI/BI Dashboard.",
          "<b>Delta na prática:</b> MERGE, Change Data Feed, time travel, RESTORE, constraints, shallow clone, evolução de schema e liquid clustering no lugar de partições fixas."
        ] },
        { h: "Modelo de Previsão de Demanda", ul: [
          "<b>Alvos:</b> partidas e chegadas por estação por hora, com um modelo para cada.",
          "<b>Features:</b> hora, dia da semana, fim de semana, clima (temperatura, sensação térmica, umidade, chuva, neve, vento, nuvens, código WMO), localização e perfil histórico da estação, calculado numa janela anterior ao treino para não haver vazamento.",
          "<b>Algoritmo:</b> <code>HistGradientBoostingRegressor</code> com perda Poisson, adequada a contagens com muitos zeros.",
          "<b>Validação temporal:</b> perfil | treino | validação | teste. A busca de hiperparâmetros usa a validação, e a avaliação final usa o teste.",
          "<b>Baseline:</b> o próprio perfil histórico, o que se faria numa planilha. Cada run registra o ganho de MAE sobre ele.",
          "<b>Champion/challenger:</b> a nova versão só recebe o alias <code>@champion</code> se bater o campeão atual no mesmo teste. Voltar atrás é só trocar o ponteiro."
        ] },
        { h: "Recomendação de Rebalanceamento", p: ["O scoring distribuído com <code>mlflow.pyfunc.spark_udf</code> projeta o estoque de cada estação ao fim do horizonte: <code>bikes_projetadas = bikes_agora − Σ partidas previstas + Σ chegadas previstas</code>."], ul: [
          "<b>RISCO_VAZIA:</b> estações abaixo do colchão de segurança.",
          "<b>RISCO_CHEIA:</b> estações sem docas livres.",
          "Cada recomendação traz a quantidade sugerida de bikes a levar ou retirar e uma prioridade."
        ] },
        { h: "Governança com Unity Catalog", ul: [
          "<b>Catálogo, schemas e Volumes:</b> arquivos, tabelas, features e modelos governados num só lugar.",
          "<b>Grants por grupo:</b> analistas leem só o <code>gold</code>; engenheiros escrevem em bronze, silver, gold e ml.",
          "<b>Row filter e column mask:</b> um parceiro vê só as viagens de membros, com coordenadas arredondadas.",
          "<b>Lineage:</b> rastreio do CSV até a recomendação via <code>system.access.table_lineage</code>.",
          "<b>Documentação e descoberta:</b> tags, comentários e <code>information_schema</code> no Catalog Explorer, além de Lakehouse Monitoring para drift da feature table."
        ] }
      ]
    },
    {
      id: "covid-python", cat: "python", title: "Covid-19 Mundial",
      summary: "Análise exploratória dos dados mundiais de Covid-19 em Python, com o relatório completo exportado em PDF.",
      stack: ["Python", "Jupyter", "Pandas"],
      embed: { type: "pdf", url: DRIVE_EMBED("1A2Kz4WncxSmCApvLm42sKnkobI4Qz6mp") },
      links: [{ label: "Relatório em PDF", url: DRIVE("1A2Kz4WncxSmCApvLm42sKnkobI4Qz6mp") }]
    },
    {
      id: "mercado-financeiro", cat: "python", title: "Finanças e Mercado Financeiro",
      summary: "Projeto de análise de finanças e mercado financeiro em Python, com o relatório completo exportado em PDF.",
      stack: ["Python", "Jupyter", "Finanças"],
      embed: { type: "pdf", url: DRIVE_EMBED("16yE_pFT0JI93Gey2ILe2zErIkaNceHiW") },
      links: [{ label: "Relatório em PDF", url: DRIVE("16yE_pFT0JI93Gey2ILe2zErIkaNceHiW") }]
    },
    {
      id: "imc-pdf", cat: "python", title: "Calculadora de IMC com Gerador de PDF",
      summary: "Aplicação em Python que calcula o IMC e gera automaticamente um relatório em PDF.",
      stack: ["Python", "Geração de PDF"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/Calculadora_imc_Gerador_pdf" }]
    },
    {
      id: "kaggle-snowflake", cat: "python", title: "Ingestão de dados Kaggle com Envio para o Snowflake",
      summary: "Pipeline de ingestão de dados do Kaggle com orquestração em Prefect e carga no Snowflake.",
      stack: ["Python", "Prefect", "Snowflake", "Kaggle API"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/Ingest-o-Prefect" }]
    },
    {
      id: "precos-imoveis", cat: "python", title: "Análise de Preço dos Imóveis",
      summary: "Notebook de análise de preços de imóveis, desenvolvido no Google Colab.",
      stack: ["Python", "Google Colab", "Pandas"],
      links: [{ label: "Abrir notebook no Colab", url: "https://colab.research.google.com/drive/1NLCf-xiCVp8MXt48-HVucsWRA2aNN2e0" }]
    },

    /* ===================== IOT ===================== */
    {
      id: "radar-do-ar", cat: "iot", title: "Radar do Ar · Plataforma IoT de Qualidade do Ar com ESP32 e Agente de IA",
      subtitle: "Do sensor ao Telegram: ESP32 em C++, MQTT, pipeline em Python, mapa ao vivo e um analista em IA que não inventa números",
      summary: "Dados de qualidade do ar existem, mas estão espalhados em APIs diferentes, sem contexto e difíceis de entender para quem não é especialista. O Radar do Ar junta tudo num lugar só: um <b>ESP32</b> próprio e sensores públicos enviam as leituras, um pipeline em <b>Python</b> limpa e guarda tudo em <b>PostgreSQL/TimescaleDB</b>, um <b>dashboard em tempo real</b> mostra o mapa da cidade de São Paulo e um <b>analista de dados com Gemini</b> responde em português simples, com a confiança da resposta e o que fazer. O mesmo analista atende no <b>Telegram</b>, envia alertas automáticos e gera um <b>relatório PDF</b> padronizado.",
      stack: ["C++", "ESP32", "PlatformIO", "Wokwi", "MQTT", "Mosquitto", "HiveMQ Cloud", "Python 3.12", "FastAPI", "WebSocket", "Pydantic", "SQLAlchemy", "PostgreSQL 16", "TimescaleDB", "Pandas", "NumPy", "statsmodels", "statsforecast", "Google Gemini", "Function Calling", "ReportLab", "Matplotlib", "Telegram Bot", "React 18", "Vite", "Tailwind CSS", "MapLibre GL", "ECharts", "Docker", "GitHub Actions", "Vercel", "Neon Postgres", "pytest", "Ruff"],
      live: true,
      links: [
        { label: "Aplicação web (Painel ao vivo)", url: "https://radar-do-ar.vercel.app/", primary: true },
        { label: "Relatórios PDF", url: "https://radar-do-ar.vercel.app/#relatorios" },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/radar_do_ar_iot" }
      ],
      intro: ["Exemplo de pergunta: <i>\"Hoje é um bom dia para correr em São Paulo?\"</i> Resposta: <i>\"Sim, o ar está bom: a mediana de PM2.5 é 12,4 µg/m³ em 38 sensores, abaixo do limite de 15 da OMS. Confiança alta: muitos sensores concordam. Prefira o período da manhã.\"</i> Cada número dessa resposta é conferido contra os dados antes de aparecer na tela."],
      sections: [
        { h: "Resultados", ul: [
          "<b>100% de acurácia</b> nas avaliações do agente (10 de 10 perguntas, com Gemini real e dados fixos).",
          "<b>1.114 tokens por pergunta</b> em média, contra uma meta de no máximo 2.500.",
          "<b>64 testes</b> automatizados passando, sem rede e sem chave de API.",
          "<b>0 números sem fonte</b> publicados: o que não bate com os dados é corrigido ou marcado."
        ] },
        { h: "Do sensor ao painel", ol: [
          "<b>Dispositivo:</b> firmware do ESP32 em C++ (PlatformIO, sensor DHT22), testado no simulador Wokwi, e um simulador próprio em C++17 com 4 dispositivos e um cliente MQTT escrito à mão.",
          "<b>Mensageria:</b> as leituras chegam por MQTT (Mosquitto local, HiveMQ Cloud com TLS em produção).",
          "<b>Ingestão:</b> coletores em Python para Sensor.Community, OpenAQ, INMET e Open-Meteo (50 cidades do estado), agendados com APScheduler.",
          "<b>Pipeline:</b> normaliza para UTC, descarta valores fora da faixa física, remove duplicatas, agrega por hora e dia e detecta anomalias com z-score robusto e o limite da OMS.",
          "<b>Banco:</b> PostgreSQL 16 com TimescaleDB (hypertables e agregados contínuos) no ambiente local; na Vercel o banco é o Neon Postgres, que não tem a extensão, e o projeto cria visões materializadas com os mesmos nomes.",
          "<b>API e painel:</b> FastAPI com REST e WebSocket alimenta um dashboard em React com mapa escuro ao vivo, filtro pela área visível no mapa, previsão, comparação e ranking de bairros."
        ] },
        { h: "O harness do agente", p: ["Um LLM sozinho é caro, imprevisível e às vezes inventa números. O harness é a camada de Python em volta do Gemini que resolve isso com código, não com prompt:"], ul: [
          "<b>Guardrails:</b> recusa pergunta fora do tema, longa demais ou com injeção de prompt antes de chamar o modelo (custo zero).",
          "<b>Cache, orçamento e roteador:</b> perguntas repetidas saem do cache; há limite de tokens por chamada e por dia; só as ferramentas necessárias são enviadas ao modelo.",
          "<b>Cadeia de modelos com disjuntor:</b> se a cota de um modelo acaba, a próxima pergunta vai direto para o seguinte, sem esperar.",
          "<b>Verificador de números:</b> cada número da resposta é procurado nos dados das ferramentas; se não bater, há uma tentativa de correção e, se ainda falhar, a resposta sai marcada.",
          "<b>Tracer e evals:</b> cada pergunta vira uma linha de log com passos, tokens e tempo; o CI reprova se a acurácia cair abaixo de 95% ou o custo passar de 2.500 tokens."
        ] },
        { h: "Análise estatística", ul: [
          "O Gemini nunca calcula: toda estatística sai do Python.",
          "<b>Tendência:</b> teste de Mann-Kendall com correção para autocorrelação e Sen's slope; decomposição STL.",
          "<b>Comparação de períodos:</b> diferença de médias com intervalo de confiança de 95% por block bootstrap.",
          "<b>Previsão:</b> AutoETS (statsforecast) com backtest (MAE, MAPE) e faixa de 90% por conformal prediction."
        ] },
        { h: "Telegram, alertas e relatório", ul: [
          "<b>Bot do Telegram:</b> menu de botões (ar agora, bairro pior, previsão, alertas), texto livre e linguagem para leigos; respostas padronizadas custam 0 tokens.",
          "<b>Alertas automáticos:</b> aviso quando o ar passa do limite da OMS ou tem um pico incomum.",
          "<b>Relatório PDF:</b> modelo padrão de 10 páginas com 19 gráficos, sempre as mesmas seções na mesma ordem e código único; o Gemini escreve só a frase de resumo da capa, também verificada."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>C++ / ESP32:</b> firmware, simulador Wokwi e simulador nativo compilado no Docker.",
          "<b>Python:</b> ingestão, pipeline, análises, API, agente, PDF e bot.",
          "<b>PostgreSQL + TimescaleDB:</b> séries temporais e agregados por hora e dia.",
          "<b>React + MapLibre + ECharts:</b> painel responsivo com 7 telas (Painel, Comparar, Previsão, Sensores, Alertas, Relatórios, Analista).",
          "<b>Docker, GitHub Actions e Vercel:</b> um comando sobe tudo localmente; o CI roda lint, testes, build e evals; a Vercel publica, a custo zero, o site, a API como função Python e um cron diário de coleta, com o banco no Neon Postgres."
        ] }
      ],
      images: [
        { src: "img/radar-1.png", cap: "Painel: mapa ao vivo, indicadores, ranking de bairros e o analista de dados" },
        { src: "img/radar-2.png", cap: "Arquitetura completa em 8 camadas, do sensor ao Telegram" },
        { src: "img/radar-3.png", cap: "Versão para celular: painel, previsão e analista" },
        { src: "img/radar-4.png", cap: "Bot do Telegram respondendo em linguagem simples, com menu de botões" },
        { src: "img/radar-5.png", cap: "As 10 páginas do relatório PDF padronizado" }
      ]
    },

    /* ===================== APLICAÇÕES WEB ===================== */
    {
      id: "biko-ai", cat: "web", title: "Bikô Aí · Plataforma de Bicos com Portal Web, App Mobile e IA",
      subtitle: "Conecta empresas e famílias a quem quer fazer bicos: portal em React, app em React Native, API em FastAPI e um consultor com Gemini",
      summary: "<b>Tem bico? Bikô Aí.</b> Plataforma que conecta empresas e famílias que precisam de gente por um ou poucos dias a pessoas que querem fazer bicos. São três partes: o <b>portal das empresas</b> (React + Vite), o <b>app do colaborador</b> (React Native + Expo, um código só para Android, iPhone e navegador) e uma <b>API em Python/FastAPI</b> com PostgreSQL que concentra as regras de negócio, os pagamentos, o WhatsApp e a <b>IA com Gemini</b>, que responde como especialista no negócio usando os dados da própria conta.",
      stack: ["Python 3.12", "FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "PostGIS", "SQLite", "JWT", "React 18", "Vite", "TypeScript", "React Router", "React Native", "Expo", "Expo Router", "Google Gemini", "Claude API", "Pix (BR Code)", "WhatsApp Cloud API", "Resend", "BrasilAPI", "S3 / MinIO", "Metabase", "Docker", "GitHub Actions", "Vercel", "pytest", "Sentry"],
      links: [
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/BIiKo_AI", primary: true }
      ],
      intro: ["Do lado da empresa: publicar a vaga em 3 passos, negociar com os candidatos, pagar por Pix, cartão, boleto ou TED, liberar o pagamento e conversar com o <b>Consultor IA</b> (\"quanto gastei esse mês?\"). Do lado do colaborador: ver bicos perto de casa, negociar o valor, fazer check-in com foto e localização, acompanhar do Pix da empresa até o dinheiro na conta e mostrar uma identidade digital com QR que muda a cada 5 minutos."],
      sections: [
        { h: "As três partes", ul: [
          "<b>Portal das empresas (React + Vite):</b> painel com contagem regressiva do Pix, vagas com profissão da CBO e sugestão de preço justo, candidatos, contratos, relatório mensal com CSV, equipe e páginas públicas de validação com assinatura no dedo.",
          "<b>App do colaborador (React Native + Expo):</b> cadastro com CPF, selfie e documento pela câmera, desbloqueio por digital ou rosto, bicos dentro do raio, negociação, check-in com cerca de 300 m, treinamentos, kit, botão de emergência e exclusão de conta.",
          "<b>API (Python + FastAPI):</b> autenticação, cadastro, vagas, propostas, contratos, pagamentos, webhooks, painel da equipe e um worker que roda a cada 10 minutos."
        ] },
        { h: "IA especialista no negócio", p: ["Cada mensagem passa por camadas, da mais certa para a mais flexível:"], ol: [
          "<b>Dados da conta:</b> \"quando eu recebo?\" ou \"quem está trabalhando?\" são respondidas com dados reais do banco, sem IA e sem errar número.",
          "<b>Base fixa do negócio:</b> perguntas sobre seguro, taxa e adicionais saem da documentação.",
          "<b>Gemini especialista:</b> recebe a base de conhecimento inteira e os dados da conta, com instrução para nunca inventar valores; também classifica a intenção em JSON com nível de confiança.",
          "<b>Nenhuma pergunta se perde:</b> sem resposta segura, a pergunta vai para o painel da equipe; um robô rascunha a resposta e ela só entra na base depois de aprovada por uma pessoa."
        ] },
        { h: "Robô D-1 das profissões (CBO)", p: ["Mantém as 2.684 ocupações da Classificação Brasileira de Ocupações atualizadas todo dia às 03:00: carga completa numa tabela de staging, <b>merge</b> na tabela oficial (insere, atualiza, desativa e reativa, sem apagar), histórico de cada mudança e classificação das profissões novas pelas regras e pelo Gemini. Arquivos suspeitos (menos de 2.000 linhas) não alteram nada."] },
        { h: "Regras de negócio", ul: [
          "Dias úteis com feriados nacionais, móveis e locais; prazo do Pix e repasse em até 2 dias úteis, nunca antes do check-out.",
          "Comissão, desconto do kit, transporte, adicionais noturno, sábado, domingo e feriado, fidelidade e reputação com níveis Bronze a Diamante.",
          "Pix com BR Code gerado pelo sistema, negociação com até 3 contrapropostas e respostas pelo WhatsApp.",
          "Os exemplos numéricos da documentação viraram testes automáticos."
        ] },
        { h: "Qualidade e publicação", ul: [
          "<b>43 testes</b> automatizados (regras, fluxo completo, IA simulada e robô da CBO) e checagem de tipos no portal e no app.",
          "<b>Docker Compose</b> com API, worker e PostgreSQL; GitHub Actions para testes e o robô diário.",
          "Pronto para a <b>Vercel</b> (portal, app web e API) e para um servidor open source com HTTPS, PostGIS, MinIO, Metabase e backup diário."
        ] }
      ],
      images: [
        { src: "img/biko-1.jpg", cap: "Portal das empresas: prazo do Pix em destaque, vagas abertas e quem está trabalhando" },
        { src: "img/biko-2.jpg", cap: "Contratos e pagamentos com o Consultor IA respondendo com os dados da empresa" },
        { src: "img/biko-3.jpg", cap: "App do colaborador no iPhone: assistente, bicos, negociação, identidade digital e ajuda" },
        { src: "img/biko-4.jpg", cap: "O mesmo app no Android, gerado do mesmo código com Expo" },
        { src: "img/biko-5.jpg", cap: "O portal das empresas no celular, em uma coluna com menu embaixo" }
      ]
    },

    /* ===================== VISÃO COMPUTACIONAL ===================== */
    {
      id: "leitor-expressoes", cat: "visao", title: "Leitor de Expressões · Visão Computacional no Navegador com IA Multimodal",
      subtitle: "Expressão, olhar, gestos e objetos lidos pela webcam em tempo real com MediaPipe, e qualquer objeto identificado pelo Gemini",
      summary: "Aplicação que lê, ao vivo pela webcam, a <b>expressão do rosto</b>, a <b>direção do olhar</b>, as <b>mãos e gestos</b> e os <b>objetos</b> em cena. Toda a visão computacional roda <b>no próprio navegador</b> com <b>MediaPipe</b> (WebAssembly + GPU): o vídeo nunca sai do dispositivo. Quando a pessoa mostra algo diferente, uma única foto vai para o <b>Gemini</b>, que identifica <b>qualquer objeto</b> e devolve nome, detalhe e posição em JSON. Funciona no computador, tablet e celular, e tem uma versão desktop em <b>Python com OpenCV</b>.",
      stack: ["JavaScript", "MediaPipe Tasks", "WebAssembly", "WebGL / GPU", "Face Landmarker", "Blendshapes", "Hand Landmarker", "Object Detection", "Google Gemini", "Visão multimodal", "Structured Output (JSON)", "Three.js", "Canvas API", "Web Speech API", "MediaRecorder", "Node.js", "Vercel Serverless", "Python", "OpenCV", "NumPy", "Pillow", "pyttsx3"],
      live: true,
      links: [
        { label: "Aplicação web (Abrir o Leitor)", url: "https://leitor-de-expressoes.vercel.app/", primary: true },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/Visao_computacional_LLM" }
      ],
      intro: ["Basta clicar em <b>Ativar câmera</b>: em segundos o painel mostra a expressão, para onde a cabeça e os olhos apontam, quantas vezes a pessoa pisca, os gestos das mãos e os objetos à vista. Mostre uma caneca, uma chave ou um livro parado em frente à câmera e a IA diz o que é."],
      sections: [
        { h: "O que ele lê", ul: [
          "<b>Expressão:</b> 52 <i>blendshapes</i> (músculos do rosto) comparados com o rosto neutro da própria pessoa e suavizados ao longo do tempo.",
          "<b>Olhar:</b> giro, elevação e inclinação da cabeça em graus e posição da íris, medidos separadamente.",
          "<b>Mãos e gestos:</b> 21 pontos por mão; os gestos saem de regras de distância entre os dedos.",
          "<b>Objetos:</b> 80 categorias comuns marcadas ao vivo e qualquer outro objeto identificado pelo Gemini.",
          "<b>Atenção:</b> piscadas por minuto, alerta de olhos fechados, percentual de atenção, vários rostos, gráfico e registro de eventos."
        ] },
        { h: "Como a direção do olhar é calculada", ol: [
          "<b>Medir:</b> o giro é a posição do nariz entre as laterais do rosto; a elevação, entre testa e queixo; os olhos, a posição da íris dentro do olho (pontos do Face Mesh de 478 pontos).",
          "<b>Comparar com a calibração:</b> cada medida menos a média do rosto neutro, então funciona com a câmera em qualquer ângulo. Um anel animado em volta do rosto guia a calibração.",
          "<b>Decidir e estabilizar:</b> passou do limiar, vira esquerda, direita, cima ou baixo; o valor precisa se manter por 450 ms antes de ser anunciado, para não piscar entre direções."
        ] },
        { h: "Arquitetura", ul: [
          "<b>No dispositivo:</b> webcam → MediaPipe (rosto, mãos, objetos) → análise (expressão, olhar, gestos) → tela, painel e voz. O canvas é desenhado espelhado e o painel atualiza 10 vezes por segundo.",
          "<b>Na nuvem, só quando precisa:</b> se a imagem está parada e a cena mudou, uma foto de 640 px vai para uma função serverless na Vercel, que chama o Gemini Flash-Lite e devolve, em JSON, o nome, o detalhe e a caixa de cada objeto.",
          "<b>Versão Python:</b> a mesma lógica em uma janela OpenCV, com MediaPipe na CPU, voz com pyttsx3 e gravação em .mp4."
        ] },
        { h: "Custo de IA sob controle", ul: [
          "Cerca de <b>800 tokens por análise</b>, com o consumo de cada chamada registrado no servidor.",
          "Modelo mais barato primeiro (Flash-Lite) com troca automática, raciocínio mínimo e resposta limitada a 600 tokens.",
          "Foto reduzida para 640 px em JPEG 80%; identificação automática limitada a 4 por minuto e 8 análises por minuto por visitante."
        ] },
        { h: "Privacidade e segurança", ul: [
          "O <b>vídeo é processado no dispositivo</b> e nunca é armazenado; só uma foto vai para a IA, quando a pessoa mostra algo ou pede uma análise.",
          "A chave do Gemini fica só no servidor; a função valida tamanho da imagem, origem permitida e limite por IP.",
          "A IA é instruída a não identificar a pessoa nem inferir atributos sensíveis."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>public/app.js:</b> visão computacional, desenho, voz, gravação (.webm e .png) e chamadas à IA.",
          "<b>public/hero.js:</b> giroscópio 3D da tela de abertura em Three.js.",
          "<b>api/analyze.js:</b> função serverless que valida, limita e chama o Gemini.",
          "<b>python/visao.py:</b> versão desktop com OpenCV, MediaPipe e Gemini."
        ] }
      ],
      images: [
        { src: "img/visao-1.jpg", cap: "Tela de abertura no computador, com o giroscópio 3D e o painel de leituras" },
        { src: "img/visao-2.jpg", cap: "Versão para celular, com os botões em grade" },
        { src: "img/visao-3.png", cap: "Recursos: expressão, olhar, mãos, objetos, calibração, voz, gravação e layout responsivo" },
        { src: "img/visao-4.png", cap: "Como a direção do olhar é calculada a partir dos pontos do rosto e da íris" }
      ]
    },

    /* ===================== LOOKER STUDIO ===================== */
    {
      id: "performance-comercial", cat: "looker", title: "Performance Comercial",
      summary: "Dashboard executivo de performance comercial no Looker Studio: faturamento, quantidade de vendas, ticket médio, peso movimentado e cobertura de clientes, com evolução histórica, visão geográfica e filtros por ano, mês, categoria, linha e estado.",
      stack: ["Looker Studio", "KPIs", "Geo"],
      embed: { type: "looker", url: "https://lookerstudio.google.com/embed/reporting/97d19117-2936-474e-a6d5-41a17e7270a7" },
      links: [{ label: "Abrir no Looker Studio", url: "https://lookerstudio.google.com/reporting/97d19117-2936-474e-a6d5-41a17e7270a7" }],
      sections: [
        { h: "Indicadores de Destaque (KPIs)", ul: [
          "<b>Faturamento:</b> Apresenta o total de vendas em valor monetário.",
          "<b>Quantidade de Vendas:</b> Informa o volume total de transações realizadas.",
          "<b>Ticket Médio:</b> Mostra o valor médio por venda, ajudando a avaliar o comportamento do consumidor.",
          "<b>Peso Total:</b> Quantidade física movimentada em quilos, útil para logística e abastecimento.",
          "<b>Cobertura:</b> Número total de pontos de venda ou clientes atendidos."
        ] },
        { h: "Indicadores ao Longo do Tempo", ul: ["Um gráfico de colunas exibe a evolução do faturamento ao longo dos anos.", "Permite identificar sazonalidades, tendências de crescimento ou retração comercial.", "Ideal para análises históricas e comparações anuais."] },
        { h: "Distribuição das Vendas", ul: [
          "<b>% Vendas por Linha:</b> Gráfico de pizza segmentando o total de vendas por linha de produto (como Biscoitos, Alimentos, etc.).",
          "Identifica quais linhas possuem maior representatividade nas vendas totais.",
          "Auxilia no foco comercial e em decisões de portfólio.",
          "<b>Vendas por Grupo de Produtos:</b> Gráfico de barras com os grupos de produtos mais vendidos.",
          "Permite identificar os principais impulsionadores de receita dentro de cada linha.",
          "Apoia decisões de marketing, sortimento e precificação."
        ] },
        { h: "Performance por Gerente", ul: ["Tabela comparativa com os principais indicadores individuais por gerente.", "Inclui dados de faturamento, quantidade de vendas, ticket médio e cobertura.", "Facilita o acompanhamento de metas comerciais e avaliação de desempenho da equipe."] },
        { h: "Cobertura Geográfica", ul: ["Mapa interativo com a distribuição geográfica das vendas realizadas.", "Permite análise por região, facilitando decisões estratégicas e táticas.", "Importante para identificar áreas com maior ou menor penetração comercial."] }
      ]
    },

    /* ===================== SQL ===================== */
    {
      id: "sql-ecommerce", cat: "sql", title: "Análise e Classificação de Empresas de E-commerce",
      subtitle: "Com foco em especialização por plataforma",
      summary: "Query analítica no BigQuery que classifica empresas de desenvolvimento de e-commerce pela plataforma principal (Shopify, Magento, WooCommerce e outras), mede em quantas plataformas cada uma atua e cruza isso com porte e localização. Usa CTEs, window functions e arrays para gerar rankings por plataforma.",
      stack: ["SQL", "BigQuery", "CTEs", "Window Functions", "Arrays"],
      links: [{ label: "Dataset no Kaggle", url: "https://www.kaggle.com/datasets/nuritasthedataist/ecommerce-companies-dataset" }],
      sections: [
        { h: "Objetivo da Análise", p: ["A query foi desenvolvida para responder a perguntas como:"], ul: [
          "Qual é o foco principal de cada empresa em termos de plataforma de e-commerce?",
          "Quantas plataformas de e-commerce uma empresa atua ativamente?",
          "Como o foco em e-commerce e o tamanho mínimo de projeto variam entre diferentes portes de empresa?",
          "Quais são as estatísticas de foco e diversidade por estado/país?",
          "Quais são as top empresas por cada plataforma principal de e-commerce, baseadas no foco e no tamanho do projeto?"
        ] }
      ],
      code: { label: "Query (BigQuery)", src: "assets/sql/ecommerce.sql.txt" },
      images: [{ src: "img/sql-0.jpg", cap: "Exemplo dos dados de saída" }]
    },
    {
      id: "sql-risco-cartoes", cat: "sql", title: "Análise e Monitoramento de Risco em Transações com Cartões de Crédito",
      subtitle: "Com foco em detecção de padrões de comportamento pós-exposição a risco",
      summary: "Este projeto consiste em uma análise SQL avançada com foco na detecção e acompanhamento de comportamentos de risco em clientes expostos a fatores de fraude. Através da integração de dados de transações financeiras, informações cadastrais de usuários e atributos dos cartões de crédito utilizados, buscamos identificar padrões suspeitos, calcular indicadores de risco e analisar a persistência de uso após detecção de fraudes.",
      stack: ["SQL", "BigQuery", "Score de risco", "Coorte", "Geo"],
      intro: ["A análise inclui também uma abordagem de coorte, permitindo visualizar como clientes se comportam nos meses seguintes ao primeiro indício de risco (como uso de cartão exposto na dark web)."],
      sections: [
        { h: "Objetivo da Análise", p: ["A análise foi desenvolvida para responder a perguntas como:"], ul: [
          "Quais clientes tiveram cartões associados à dark web e continuaram usando após o risco?",
          "Quais são os padrões de transações associadas a risco (valores altos, ausência de chip, MCCs suspeitos)?",
          "Qual o tempo médio de uso do cartão após o primeiro sinal de risco?",
          "Qual a porcentagem de transações acima de 80% do limite de crédito?",
          "Como se comporta o volume de transações em diferentes regiões ou estados após o risco?",
          "Há correlação entre crédito baixo e transações de valor elevado?",
          "Quais são os MCCs mais comuns em transações de clientes com alto endividamento?"
        ] }
      ],
      code: { label: "Query (BigQuery)", src: "assets/sql/risco-cartoes.sql.txt" },
      images: [{ src: "img/sql-1.jpg", cap: "Exemplo dos dados de saída" }]
    },

    /* ===================== DBT ===================== */
    {
      id: "soc-flow", cat: "dbt", title: "SOC Flow · Centro de Triagem de E-commerce com dbt, 26 KPIs, Agente de IA e Servidor MCP",
      summary: "Simulação completa de um centro de triagem de e-commerce (SOC), do caminhão que encosta na doca até o pacote entregue no last mile hub. O projeto entrega o <b>farol dos 26 KPIs</b> da operação em sete pilares, modelados em <b>dbt</b> com testes e contratos, <b>alertas automáticos</b> de backlog e SLA, um <b>app operacional</b> com agente de IA, um <b>dashboard executivo</b> e um <b>servidor MCP</b> que expõe as métricas validadas para qualquer cliente de IA, sem SQL livre.",
      stack: ["dbt Core", "DuckDB", "SQLite", "SQL", "Python", "Simulação", "Node.js", "Express", "Google Gemini", "Agentes de IA", "MCP", "Plotly Dash", "Pytest", "GitHub Actions", "Slack / Discord", "Logística"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/projeto_logistico_start_end", primary: true }],
      intro: ["Trabalho num centro de triagem e quis um projeto que mostrasse o dia a dia real da operação: pacote PP passando no sorter, geladeira indo para a linha de bulk, caixa amassada parando na EHA, carreta saindo meio vazia e o turno da noite segurando o pico do line haul com metade do time. Nenhum dado é de empresa real. Tudo sai de um simulador com regras e taxas calibradas para se comportar como uma operação de verdade."],
      sections: [
        { h: "Arquitetura", ul: [
          "<b>Simulador em Python:</b> gera caminhões, pacotes, bipagens, avarias, viagens, quadro de pessoal e rituais de segurança num SQLite operacional.",
          "<b>dbt + DuckDB:</b> staging, intermediate e marts lendo o SQLite, com 79 de 79 testes e contratos passando. O <code>profiles.yml</code> já tem um target BigQuery.",
          "<b>Publicação só com testes verdes:</b> um hook no fim do <code>dbt build</code> copia os marts de volta ao banco só se nenhum teste falhou. Dashboard, alertas e agente leem apenas as tabelas <code>mart_*</code>; se algo quebra, continuam mostrando a última versão boa.",
          "<b>Orquestração:</b> GitHub Actions roda o CI em todo push e o pipeline de hora em hora."
        ] },
        { h: "Os 26 KPIs", p: ["Farol da operação em sete pilares: pessoas, produtividade, pátio e travessia, janelas e backlog, frota, qualidade e segurança. As definições que mudam o resultado ficaram explícitas no código: o dia operacional começa às 6h, os turnos vão de T1 a T3, o CPT on Time por turno é medido pela coorte de recebimento e só dias fechados entram no farol. O catálogo de KPIs é um seed do dbt e gera a documentação automaticamente."] },
        { h: "IA aplicada à operação", ul: [
          "<b>Classificação de avarias (EHA):</b> o operador descreve o problema em texto livre e o sistema decide etapa, tipo de dano, responsabilidade e destino do pacote. Regras em regex fazem a checagem cruzada, o Gemini responde três vezes e vale o voto da maioria, toda evidência citada precisa existir na descrição e a política corrige combinações proibidas. O caso só fecha sozinho com confiança de pelo menos 0,85; fora disso vai para revisão humana.",
          "<b>Agente da operação:</b> responde e executa ações por ferramentas, nunca por SQL. O harness limita passos e tokens, valida argumentos, separa leitura de escrita (no modo assistido ele só propõe), tem orçamento de escritas e confere se cada número da resposta veio de uma ferramenta. Tudo fica auditado.",
          "<b>Autopiloto:</b> a cada 15 minutos classifica os casos novos, dispara os alertas e resume o turno.",
          "<b>Servidor MCP:</b> dez ferramentas somente leitura sobre os marts publicados (scorecard, série de KPI, comparação de turnos, rotas, sellers, backlog, acurácia da IA e frescor dos dados), com conexão em modo leitura e argumentos validados contra listas fechadas."
        ] },
        { h: "Qualidade e avaliação", ul: [
          "72 testes Python, 27 testes do app Node e 79 testes e contratos no dbt.",
          "Eval com gabarito escrito à mão para medir a classificação de avarias. Só com regras: 99,8% de acerto na responsabilidade em 400 casos simulados e 92,9% em 28 casos escritos à mão, onde o modelo deve fazer diferença.",
          "As regras de tamanho, turno e CPT existem em Python e em JavaScript, e os dois lados rodam os mesmos casos de teste para não divergirem."
        ] },
        { h: "Decisões de engenharia", ul: [
          "<b>SQLite + DuckDB em vez de warehouse:</b> roda em qualquer máquina sem conta em nuvem, com o target BigQuery pronto.",
          "<b>Dashboard calibrado contra a realidade:</b> a primeira versão tinha quase tudo vermelho. A investigação mostrou dois bugs (dias parciais contando como fechados e a linha de bulk com capacidade abaixo da demanda), não uma operação ruim.",
          "<b>O gerador nunca apaga o que veio do app:</b> casos classificados pela IA e checklists de segurança lançados por um líder são preservados."
        ] }
      ],
      images: [
        { src: "img/soc-flow-1.png", cap: "Visão da operação: onde os pacotes estão agora, filas por esteira e rotas rodando vazias" },
        { src: "img/soc-flow-2.png", cap: "Visão da operação no tema claro" },
        { src: "img/soc-flow-3.png", cap: "Farol dos 26 KPIs: meta, valor do dia, status e os últimos 14 dias" },
        { src: "img/soc-flow-4.png", cap: "Turnos e pessoas: comparativo T1, T2 e T3, presença do time fixo e diaristas" }
      ]
    },
    {
      id: "dbt-finance-planning", cat: "dbt", title: "FP&A com dbt · DRE, Aging e Previsto x Realizado com Contratos, Semantic Layer e Write-Audit-Publish",
      summary: "Planejamento financeiro (FP&A) de ponta a ponta para uma distribuidora fictícia, a Aurora Distribuidora S.A. O projeto entrega <b>DRE gerencial</b>, <b>aging da carteira de cobrança</b> e <b>previsto x realizado</b>, com contratos de dados, semantic layer em MetricFlow, Great Expectations e publicação em produção só depois da auditoria (Write-Audit-Publish), tudo orquestrado no Airflow 3 com Cosmos.",
      stack: ["dbt Core 1.12", "DuckDB", "SQL", "MetricFlow", "Data Contracts", "ODCS", "Great Expectations", "Write-Audit-Publish", "SCD Tipo 2", "Modelagem Dimensional (Kimball)", "Apache Airflow 3", "Astronomer Cosmos", "Docker", "GitHub Actions", "Python", "Parquet", "Google Gemini", "Finanças"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/dbt_finance_planning", primary: true }],
      intro: ["Os números de um fechamento financeiro precisam bater. O projeto trata cada etapa como contrato: o dado entra num banco de auditoria, passa por testes do dbt e por suítes do Great Expectations, e só então é publicado em produção numa transação única. Se algo crítico falha, produção continua com a versão anterior."],
      sections: [
        { h: "Produtos de dados", ul: [
          "<b>DRE gerencial:</b> receita, CMV, despesas, EBITDA e margens por mês, centro de custo e conta (<code>fct_dre_gerencial</code>, <code>rpt_dre_gerencial</code>).",
          "<b>Aging da carteira de cobrança:</b> faixas de vencimento, inadimplência, PDD requerida, DSO e CEI (<code>fct_aging_carteira</code>, <code>rpt_aging_resumo</code>, <code>rpt_indicadores_cobranca</code>).",
          "<b>Previsto x realizado:</b> orçado, forecasts e realizado lado a lado, com acurácia de forecast por WAPE e viés (<code>fct_orcado_vs_realizado</code>, <code>fct_acuracia_forecast</code>, <code>rpt_acuracia_forecast</code>)."
        ] },
        { h: "Boas práticas aplicadas", ul: [
          "<b>Contratos de dados:</b> <code>contract.enforced</code> nos marts e contratos ODCS v3 conferidos contra o manifest do dbt.",
          "<b>Semantic layer (MetricFlow):</b> 6 semantic models, 26 métricas (incluindo YTD, YoY e semi-aditivas) e 4 saved queries exportadas para CSV.",
          "<b>Great Expectations (GX Core 1.x):</b> 5 suítes em YAML com 31 expectativas, cada uma com severidade crítica ou de alerta.",
          "<b>Write-Audit-Publish:</b> escrita em <code>fpa_audit.duckdb</code>, auditoria, impressão digital das tabelas e publicação atômica em <code>fpa_prod.duckdb</code> pela macro <code>wap_publicar</code>.",
          "<b>Histórico:</b> snapshot SCD Tipo 2 do rating de crédito dos clientes."
        ] },
        { h: "Dados sintéticos que contam uma história", p: ["Os dados são gerados por uma camada de cenário (determinística por padrão, ou escrita pelo Google Gemini com <code>--gemini</code>) e um motor determinístico, para que as conciliações sempre fechem: razão, plano de contas, centros de custo, clientes, faturas, recebimentos, versões de orçamento e câmbio PTAX."] },
        { h: "O que observar nos resultados", ul: [
          "<b>2024 e 2025:</b> crescimento de cerca de 1,2% ao mês e margem EBITDA entre 7% e 8%.",
          "<b>A partir de abril de 2026:</b> vendas 8% menores e pressão no CMV. O EBITDA de 2026 cai, o atingimento do orçamento piora e o forecast de março de 2026 tem o maior WAPE e o maior viés.",
          "<b>Cobrança a partir de março de 2026:</b> clientes com rating C, D ou sem rating passam a pagar pior. Sobem inadimplência, PDD requerida e DSO; o CEI cai.",
          "<b>Qualidade:</b> o Great Expectations aprova com alertas (atingimento de receita fora de 85% a 115% e CEI abaixo de 50%), sem bloquear a publicação."
        ] },
        { h: "Orquestração e CI", ul: [
          "<b>Airflow 3 + Astronomer Cosmos:</b> uma task por nó do dbt, da extração até a publicação em produção.",
          "<b>Assets:</b> a publicação dispara a DAG <code>fpa_relatorios_semanticos</code>, que roda as saved queries do MetricFlow e gera os CSVs.",
          "<b>Docker Compose</b> para subir o ambiente e <code>make wap</code> para rodar o fluxo completo localmente.",
          "<b>GitHub Actions:</b> cada pull request roda o Write-Audit-Publish inteiro."
        ] },
        { h: "Em números", ul: [
          "9 fontes, 30 modelos (10 staging, 4 intermediate, 12 marts e 4 reports), 4 seeds e 1 snapshot.",
          "11 contratos de modelo, 105 testes de dados, 4 testes unitários e 3 contratos ODCS.",
          "Cerca de 57 mil linhas no razão e 31 mil linhas de aging, além de 3 exposures documentadas."
        ] }
      ],
      images: [
        { src: "img/dbt-fin-1.png", cap: "Arquitetura: origens, banco de auditoria, portão de qualidade e publicação em produção" },
        { src: "img/dbt-fin-2.png", cap: "Linhagem do projeto dbt (gerada a partir do manifest.json): 43 nós e 55 dependências" },
        { src: "img/dbt-fin-3.png", cap: "DAG do Airflow com Cosmos e a DAG de relatórios disparada por Asset" }
      ]
    },
    {
      id: "educacao-dbt", cat: "dbt", title: "Educação · Pipeline ETL com Python + dbt em Docker",
      summary: "Este projeto implementa um pipeline de ETL completo para dados educacionais do INEP/IBGE, utilizando Python, dbt e PostgreSQL, todos orquestrados em contêineres Docker. O objetivo é extrair, organizar e disponibilizar dados em camadas estruturadas (Bronze → Silver → Gold), otimizando a análise e a visualização em ferramentas de BI como Power BI ou Looker Studio.",
      stack: ["Python 3.11", "dbt-core 1.7", "PostgreSQL 17", "Docker Compose", "Pandas"],
      links: [{ label: "Repositório no GitHub", url: "https://github.com/Pantercode/br-educacao-python-dbt-postgres" }],
      sections: [
        { h: "Objetivos do Projeto", ul: ["Centralizar e versionar a extração de dados públicos de educação.", "Organizar dados em camadas de arquitetura moderna para análises eficientes.", "Garantir reprodutibilidade e facilidade de implantação em qualquer ambiente.", "Automatizar a tipagem e transformação de dados com dbt.", "Criar base confiável para indicadores e dashboards analíticos."] },
        { h: "Arquitetura da Solução", pre: "API INEP/IBGE\n      │\n      ▼\nPython Extractor (Pipeline)\n      │\n      ├── dbt seed → Bronze (dados brutos em CSV)\n      └── dbt run  → Silver (dados tratados) / Gold (dados analíticos)" },
        { h: "Componentes Principais", ul: [
          "<b>Pipeline Python:</b> Responsável por consumir a API, gerar arquivos CSV e iniciar o processo dbt.",
          "<b>dbt-cli:</b> Materializa as camadas e executa testes e transformações.",
          "<b>PostgreSQL 17:</b> Banco de dados destino, exposto em localhost:5433 para consumo.",
          "<b>Docker Compose:</b> Orquestração dos serviços, garantindo isolamento e padronização."
        ] },
        { h: "Principais Entregas", ul: ["Ambiente Docker configurado com Postgres, dbt e pipeline Python.", "Estrutura de schemas separados (public_raw, public_silver, public_gold).", "Pipeline reprodutível e documentado.", "Automação da extração, transformação e carga (ETL).", "Dados prontos para integração direta com ferramentas de BI.", "Documentação para instalação, execução e contribuição."] },
        { h: "Tecnologias Utilizadas", ul: ["<b>Python 3.11</b> → Extração de dados e geração de seeds.", "<b>dbt-core 1.7</b> → Transformações, materializações e testes.", "<b>PostgreSQL 17</b> → Armazenamento estruturado dos dados.", "<b>Docker/Docker Compose</b> → Orquestração de serviços.", "<b>Pandas / Requests / PyYAML</b> → Manipulação e integração de dados."] }
      ]
    },
    {
      id: "museus-brasil", cat: "dbt", title: "Museus do Brasil · ETL com dbt e DuckDB, Dash em Python, Agentes de IA e GoodData",
      live: true,
      summary: "Onde há museu no Brasil, onde não há, e como eles estão organizados. Pipeline completo de Analytics Engineering: lake particionado → dbt com Write-Audit-Publish e quarentena → painel em Python → agente de IA → GoodData. Usa dados reais do Cadastro Nacional de Museus (Ibram) cruzados com o Censo 2022.",
      stack: ["dbt-core 1.12", "DuckDB", "Python 3.12", "FastAPI", "Plotly", "Google Gemini", "GoodData", "Render"],
      links: [
        { label: "Painel publicado", url: "https://museus-do-brasil.onrender.com/", primary: true },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/DBT_Agente_Goodata" },
        { label: "Dashboard no GoodData (PDF)", url: "https://github.com/Pantercode/DBT_Agente_Goodata/blob/main/docs/gooddata-dashboard.pdf" }
      ],
      intro: ["O projeto parte de uma pergunta: quantos brasileiros moram longe de qualquer museu, e como os museus que existem se organizam? A resposta: <b>3.775 museus ativos</b>, mas em só <b>25% dos municípios</b>. <b>64 milhões de pessoas (31,5%)</b> vivem em cidade sem museu; no Maranhão, 71%."],
      sections: [
        { h: "Em um minuto", ul: [
          "<b>Os dados:</b> 4.159 museus e 536 Pontos de Memória do Ibram (API pública), 5.571 municípios e a população do Censo 2022 (IBGE).",
          "<b>Indicadores:</b> 3.775 museus ativos · 1,86 por 100 mil habitantes · 25% dos municípios têm museu · 31,5% da população sem museu na cidade · 24% têm plano museológico · 50% sem nenhum recurso de acessibilidade.",
          "<b>O que tem aqui:</b> pipeline completo de Analytics Engineering, com qualidade de dados que barra o que está errado, um painel, um agente que responde em português e o mesmo modelo no GoodData.",
          "<b>Testes:</b> 112 testes dbt, 3 testes unitários e 69 testes pytest; o agente acertou 8 de 8 perguntas na avaliação."
        ] },
        { h: "O painel", ul: [
          "<b>Páginas:</b> Panorama, Território (cobertura por porte de município, maiores cidades sem museu e os 3.659 museus com coordenada), Gestão (plano museológico, regimento e política de acervo por natureza administrativa), Acessibilidade e Qualidade (saúde de cada coleta, etapas do pipeline e todos os testes).",
          "<b>Filtros:</b> região e UF na URL (<code>/?regiao=NE</code>). Clicar numa UF no mapa filtra o painel inteiro.",
          "<b>Ctrl + K:</b> paleta de comandos para digitar uma UF, uma página ou uma pergunta em português.",
          "<b>IA no contexto:</b> todo gráfico tem <i>Perguntar sobre isto</i>; o assistente abre ao lado já sabendo qual gráfico e qual recorte você está vendo.",
          "<b>Movimento com propósito:</b> blocos entram em sequência, números contam até o valor e as barras crescem. Tudo desliga com <code>prefers-reduced-motion</code>.",
          "<b>Acessível:</b> paleta validada para daltonismo, uma tabela com os mesmos números em cada gráfico e navegação por teclado.",
          "<b>Sem estado no servidor:</b> o FastAPI monta as figuras Plotly e o navegador só desenha."
        ] },
        { h: "Como funciona", ol: [
          "<b>Coleta (ingestao/):</b> baixa a API do Ibram (Tainacan) e do IBGE com retry e paginação paralela; grava um arquivo por dia com manifesto (contagem e hash).",
          "<b>Transformação (dbt/):</b> 35 modelos em 3 camadas: esquema estrela, SCD2 incremental, One Big Table com STRUCT/ARRAY e semantic layer.",
          "<b>Qualidade (dbt/macros/):</b> valida cada coleta, roda 112 testes e só publica o que passou (Write-Audit-Publish).",
          "<b>Orquestração (orquestracao/):</b> um comando roda tudo e diz se publicou, se bloqueou ou se isolou uma coleta ruim.",
          "<b>Consumo (painel/, agente/, gooddata/):</b> painel, assistente de IA e GoodData leem a mesma camada publicada, com as mesmas métricas."
        ] },
        { h: "Modelagem", ul: [
          "<b>fct_museus_diario:</b> um registro por museu por dia, incremental por partição (reprocessa só os dias novos: <code>delete+insert</code> no DuckDB, <code>insert_overwrite</code> particionado e clusterizado no BigQuery).",
          "<b>dim_museu:</b> histórico de cada museu (SCD2) incremental, que compara os dias novos com as cerca de 4 mil versões abertas sem reler o histórico.",
          "<b>bridge_museu_tipologia:</b> museu × tipologia de acervo, com <code>peso = 1/n</code> para cada museu contar uma vez só.",
          "<b>obt_museus:</b> One Big Table, um museu por linha, com grupos aninhados em STRUCT e listas em ARRAY; é a tabela preferida do agente.",
          "<b>agg_*:</b> indicadores prontos por país, UF e município, com as razões calculadas uma vez só (ninguém tira média de razão).",
          "<b>Dimensões:</b> data, museu, município, UF, esfera administrativa, tipo de museu, temática e tipologia de acervo."
        ] },
        { h: "Qualidade e quarentena", p: ["Se a coleta de amanhã vier quebrada, o painel continua certo. Cada dia coletado é validado antes de entrar: bate com o manifesto? O volume está dentro da faixa? Os campos obrigatórios estão preenchidos? Há duplicatas?"], ul: [
          "<b>Coleta quebrada</b> (metade dos museus, campos vazios): o dia vai para quarentena com o motivo por extenso. Os marts ficam no dia anterior e a publicação acontece normalmente.",
          "<b>Regra de negócio quebrada</b> (pesos do índice somando 101): o circuit breaker barra a publicação inteira e o painel fica na última versão aprovada.",
          "<b>Tudo certo:</b> publica. Os 22 marts trocam juntos, numa transação.",
          "<b>Testado de verdade:</b> uma coleta simulada com metade dos museus e 14% sem UF foi para quarentena com o motivo <i>\"volume 2079 fora da faixa (régua 4159); campos obrigatórios vazios (sem UF 14.4%)\"</i>, e o painel continuou mostrando 3.775 museus ativos. O CI repete esse cenário a cada PR."
        ] },
        { h: "Agente de IA", p: ["Pergunte em português e a resposta chega ao vivo: cada passo aparece enquanto acontece (<i>Consultando…</i>, <i>Desenhando…</i>), o gráfico é desenhado na conversa quando faz sentido, o texto cita a fonte e mostra o SQL que rodou, e a resposta termina com três próximas perguntas clicáveis. Acerto medido: 8 de 8 perguntas com o número certo, com 1,5 passo em média."], ul: [
          "<b>Memória de exemplos:</b> 17 perguntas com SQL conferido. As 3 mais parecidas entram no contexto de cada pergunta, com a armadilha anotada. O CI roda todos os SQL.",
          "<b>Aprende com o uso:</b> 👍/👎 em cada resposta; as respostas aprovadas viram novos exemplos, via PR.",
          "<b>Sabe o que você vê:</b> o filtro do painel (UF, região) vai como contexto.",
          "<b>Seguro:</b> só lê. O SQL é validado pela árvore sintática (só SELECT, só a camada publicada) e a conexão não tem acesso a arquivo nem rede.",
          "<b>Resiliente:</b> se um modelo Gemini estiver sem cota ou lento, o agente passa para o próximo sozinho."
        ] },
        { h: "GoodData", p: ["O mesmo modelo publicado no <b>GoodData Cloud</b>, montado por código:"], ul: [
          "Dados no armazenamento do próprio GoodData (sem banco externo).",
          "Modelo lógico com Município e Museu ligados.",
          "11 métricas MAQL.",
          "Dashboard com 10 visualizações em 4 seções e filtros de região e UF.",
          "<b>Os números batem com o painel:</b> 3.775 ativos, 4.159 cadastrados, 25,1% dos municípios com museu e 31,5% da população sem museu.",
          "📄 <a href=\"https://github.com/Pantercode/DBT_Agente_Goodata/blob/main/docs/gooddata-dashboard.pdf\" target=\"_blank\" rel=\"noopener\">Baixar o dashboard em PDF</a>"
        ] }
      ]
    },

    /* ===================== ETL AO DASH COM IA ===================== */
    {
      id: "censo-escolar", cat: "python", title: "Censo Escolar · ETL + Dashboard com IA generativa",
      live: true,
      summary: "<b>Idade · Escolaridade · Localidade</b> dos alunos matriculados no Brasil, do dado bruto do INEP a um painel público e gratuito. Pipeline de dados completo sobre o <b>Censo Escolar da Educação Básica (INEP)</b>, com PySpark, dbt e Supabase (PostgreSQL), terminando num <b>dashboard público e gratuito</b>, que pode ser incorporado via <code>&lt;iframe&gt;</code>, com um chat de <b>IA generativa</b> (Google Gemini) para perguntar sobre os dados em português. 🌐 <a href=\"https://censo-escolar-dashboard.onrender.com/\" target=\"_blank\" rel=\"noopener\">Acessar a aplicação web</a>",
      stack: ["PySpark", "dbt", "Supabase (PostgreSQL)", "Plotly Dash", "Google Gemini", "Docker", "Render"],
      links: [
        { label: "Aplicação web (Dashboard)", url: "https://censo-escolar-dashboard.onrender.com/", primary: true },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/etl_completo_ao_dash_usando_ia" }
      ],
      intro: ["O objetivo é extrair, organizar e disponibilizar os dados em camadas estruturadas (Landing → Bronze → Gold → Diamond), deixando-os prontos para análise e visualização, sem depender de ferramentas de BI pagas, como Power BI ou Looker Studio."],
      sections: [
        { h: "Objetivos do Projeto", ul: [
          "Centralizar e versionar a extração dos microdados públicos de educação do INEP.",
          "Organizar os dados em camadas de uma arquitetura moderna (medalhão), para análises eficientes.",
          "Processar grande volume de dados localmente com PySpark (cerca de 217 mil escolas por ano) e levar para a nuvem apenas o dado agregado.",
          "Automatizar a modelagem e os testes de qualidade dos dados com dbt.",
          "Garantir reprodutibilidade, com scripts numerados, infraestrutura como código e deploy automatizado.",
          "Criar uma base confiável para indicadores de idade, etapa de ensino, localidade (urbana/rural) e rede (pública/privada).",
          "Democratizar o acesso: painel aberto, sem login, que pode ser incorporado em qualquer site e conta com chat de IA em linguagem natural."
        ] },
        { h: "Arquitetura da Solução", ol: [
          "<b>Fonte:</b> microdados oficiais do Censo Escolar, publicados pelo INEP.",
          "<b>Landing:</b> os arquivos são baixados e guardados exatamente como vieram.",
          "<b>Bronze:</b> o PySpark converte os arquivos CSV em formato Parquet, com tipos de dados e acentuação corrigidos.",
          "<b>Gold:</b> o PySpark soma as matrículas por ano, estado, município e rede de ensino.",
          "<b>Carga:</b> os dados agregados são enviados para o banco PostgreSQL na nuvem (Supabase).",
          "<b>Diamond:</b> o dbt transforma e testa os dados, criando uma tabela pronta para cada gráfico.",
          "<b>Dashboard:</b> o painel em Plotly Dash, publicado no Render, apresenta os indicadores e usa o Google Gemini para gerar análises automáticas e responder perguntas."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Pipeline PySpark:</b> baixa os microdados do INEP, converte e organiza os arquivos e agrega as matrículas por município e rede de ensino.",
          "<b>dbt:</b> materializa as camadas de dados no banco e executa testes automáticos de qualidade.",
          "<b>Supabase (PostgreSQL):</b> banco de dados na nuvem, gratuito, onde ficam as tabelas finais consumidas pelo painel.",
          "<b>Plotly Dash:</b> dashboard público com indicadores, gráficos interativos (clicar em um estado filtra o painel inteiro), tabelas acessíveis e chat.",
          "<b>Google Gemini:</b> gera uma leitura automática de cada gráfico e transforma perguntas em português em consultas seguras ao banco, somente de leitura.",
          "<b>Docker e Render:</b> empacotam e publicam o dashboard gratuitamente, com atualização automática a cada nova versão do código."
        ] }
      ]
    },

    {
      id: "gharchive-beam", cat: "beam", title: "GH Archive · Pipeline Medalhão com Apache Beam, PySpark e DuckDB",
      summary: "Pipeline de dados sobre os eventos públicos do GitHub (<a href=\"https://www.gharchive.org/\" target=\"_blank\" rel=\"noopener\">GH Archive</a>) em arquitetura medalhão até a camada <b>diamond</b>. A bronze usa <b>Apache Beam</b>, a silver usa <b>PySpark</b>, e a gold e a diamond rodam no <b>DuckDB</b> com procedures, dimensões <b>SCD tipo 2</b> e quality gates. A orquestração é do <b>Airflow 3</b>, a infraestrutura é provisionada por <b>Terraform</b> com esteira <b>CI/CD</b>, e um assistente <b>RAG</b> (Gemini) responde perguntas sobre os dados e sobre o próprio projeto.",
      stack: ["Python 3.12", "Apache Beam", "PySpark", "Java (JRE)", "DuckDB", "SQL", "Parquet", "Requests", "Pandas", "NumPy", "Apache Airflow 3", "PostgreSQL", "Docker", "Docker Compose", "Terraform", "Google Cloud (GCP)", "Cloud Storage", "Secret Manager", "Artifact Registry", "Workload Identity Federation", "GitHub Actions", "CI/CD", "Google Gemini (google-genai)", "RAG", "BM25", "Embeddings", "Texto-para-SQL", "Streamlit", "pytest", "Ruff"],
      links: [
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/Etl_Apache_Beam", primary: true }
      ],
      intro: ["Fluxo: data.gharchive.org → landing (requests, SHA-256) → bronze (Apache Beam, dead-letter) → silver (PySpark, 5 tabelas tipadas) → gold (DuckDB, estrela + SCD2, procedures) → diamond (DuckDB, KPIs e rankings) → assistente RAG (Gemini, texto-para-SQL + documentação citada)."],
      sections: [
        { h: "Resultado da carga (15/01/2024, 15h às 17h UTC)", ul: [
          "<b>785.389 eventos</b> reconciliados da bronze até a diamond, com 0 linhas rejeitadas e 0 chaves no membro desconhecido.",
          "Cerca de 260 mil eventos, 60 mil atores e 80 mil repositórios por hora; taxa de merge de PRs entre 75% e 78%.",
          "<b>SCD2 com histórico real:</b> 3.348 repositórios e 8 atores ganharam mais de uma versão em 3 horas (renomeações, troca de linguagem, metadado descoberto).",
          "Top 3 do dia em engajamento: <code>DataTalksClub/data-engineering-zoomcamp</code>, <code>maybe-finance/maybe</code> e <code>vanna-ai/vanna</code>.",
          "Todos os quality gates passaram nas 3 horas."
        ] },
        { h: "Camadas", ol: [
          "<b>Landing (requests):</b> arquivo <code>.json.gz</code> da hora com manifesto de bytes e SHA-256; download atômico com retry.",
          "<b>Bronze (Apache Beam):</b> Parquet bruto, uma linha por evento válido; os inválidos vão para um dead-letter em JSONL com o motivo.",
          "<b>Silver (PySpark):</b> <code>events</code>, <code>push_commits</code>, <code>pull_requests</code>, <code>issues</code> e <code>repo_metadata</code>, com schema explícito, deduplicação e e-mail pseudonimizado.",
          "<b>Gold (DuckDB):</b> modelo estrela com <code>dim_actor</code> e <code>dim_repo</code> (SCD2), <code>dim_date</code>, <code>dim_event_type</code> e as fatos de eventos, pushes e pull requests.",
          "<b>Diamond (DuckDB):</b> KPIs por hora da plataforma, scorecard diário por repositório, tendência de linguagens e perfil de contribuidores."
        ] },
        { h: "Destaques de engenharia", ul: [
          "<b>Procedures no DuckDB:</b> o DuckDB não tem stored procedures, então cada uma é um <code>.sql</code> versionado, executado dentro de uma transação, com parâmetros via <code>SET VARIABLE</code> e registro de métricas em <code>etl.procedure_run</code>.",
          "<b>SCD2 independente da ordem de carga:</b> uma hora que falhou pode ser carregada depois das seguintes; as versões se encaixam no meio do histórico, as chaves existentes são preservadas e os fatos afetados são re-apontados. Um script prova sobre os dados reais que o resultado é idêntico ao da carga em ordem.",
          "<b>Proteção contra falhas:</b> carga incompleta não substitui a publicada, a gold é protegida por gate antes de receber a silver, e só as horas faltantes são reprocessadas (comandos <code>gaps</code> e <code>backfill</code> e uma DAG própria)."
        ] },
        { h: "Assistente RAG", ul: [
          "<b>Recuperação híbrida:</b> BM25 e embeddings Gemini, fundidos por Reciprocal Rank Fusion e reordenados pelo próprio modelo.",
          "<b>Números nunca saem da memória do modelo:</b> perguntas de dados viram SQL, executado em conexão somente leitura, com validação de <code>SELECT</code> único, limite de linhas, timeout e até 2 autocorreções.",
          "<b>Corpus:</b> documentação, SQL, código Python, DAGs, Terraform, CI/CD e um catálogo com estatísticas reais de cada tabela.",
          "<b>Validação:</b> 100% de acurácia em 23 perguntas (13/13 de dados e 10/10 sobre o projeto), com mínimo de 80% exigido como gate de deploy; latência mediana de 5,2 s.",
          "Interface em Streamlit com o chat no topo e a documentação visual de cada etapa embaixo."
        ] },
        { h: "Orquestração, infraestrutura e CI/CD", ul: [
          "<b>Airflow 3:</b> DAG horária que vai do download às procedures da diamond, com quality gates por camada e uma task de falha que dispara se qualquer etapa quebrar.",
          "<b>Terraform no GCP:</b> um bucket por camada com retenção, Secret Manager, Artifact Registry e service accounts com Workload Identity Federation, sem chave guardada no repositório.",
          "<b>GitHub Actions:</b> CI com ruff, 29 testes (incluindo SCD2 no DuckDB), build da imagem e pipeline ponta a ponta em amostra; CD com <code>terraform apply</code>, push da imagem e gate de 80% do RAG."
        ] }
      ]
    },

    {
      id: "raiz-rag", cat: "agentes-py-js", title: "RAIZ · RAG e Agente de IA contra as causas do crime no Rio",
      live: true,
      subtitle: "Inteligência territorial com dados reais do ISP-RJ, RAG híbrido e agente com LLM",
      summary: "O RAIZ é um painel para quem decide políticas públicas no Rio de Janeiro. Ele usa os dados oficiais de criminalidade do Instituto de Segurança Pública (ISP-RJ) para responder a uma pergunta que a resposta policial sozinha não responde: onde e com quem a prevenção social evita mais crimes por real investido? Tudo pode ser perguntado em português a um agente de IA e enviado como relatório em PDF personalizado por e-mail.",
      stack: ["Python", "Plotly Dash", "JavaScript", "Google Gemini", "RAG híbrido", "Function Calling", "Scikit-learn", "Pandas", "NumPy", "SciPy", "ReportLab", "Docker", "Render", "GitHub Actions"],
      links: [
        { label: "Abrir o RAIZ", url: "https://raiz-v2xb.onrender.com/", primary: true },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/Rag_Analise_de_criminalidade/tree/main" }
      ],
      intro: ["A maior parte das pessoas presas no Rio é jovem, está no começo da trajetória, fora da escola e com pouca renda, e a maioria dos crimes é patrimonial. Mesmo assim, a resposta do Estado costuma chegar só depois do crime. O ISP-RJ publica, mês a mês e por delegacia, o que acontece em cada território, mas esses números raramente chegam de forma utilizável a quem cuida de educação, assistência social, trabalho, saúde e urbanismo. O RAIZ faz essa ponte: transforma a base do ISP em diagnósticos por bairro e comunidade e recomenda ações concretas, com custo, público e forma de medir resultado."],
      sections: [
        { h: "O que ele responde", ul: [
          "<b>Qual crime predomina em cada bairro e comunidade</b>, e quais estão acima da média da cidade.",
          "<b>Quem está entrando no crime em cada lugar:</b> idade, escolaridade, trabalho e renda.",
          "<b>Qual programa social atende cada perfil:</b> renda protetiva para famílias de adolescentes, escola em tempo integral, primeiro emprego, saída do tráfico, grupos para autores de violência doméstica, entre outros.",
          "<b>Com um orçamento X, o que financiar primeiro</b>, quantas reincidências isso evita e quanto custo prisional deixa de existir.",
          "<b>Uma recomendação final</b> para o recorte escolhido: onde agir, para quem, o que fazer, quanto custa, como medir e um plano de 90 dias."
        ] },
        { h: "RAG híbrido (roda local, sem custo de embeddings)", ol: [
          "<b>Entendimento da consulta:</b> detecta bairros, comunidades, crimes, faixas etárias e zonas citados, com tolerância a acento e maiúsculas, e transforma em filtros.",
          "<b>Três buscas em paralelo:</b> por palavras (TF-IDF, comportamento tipo BM25), por pedaços de palavras (aguenta erro de digitação como \"trafco\") e semântica (LSA, que aproxima sinônimos como \"assalto\" e \"roubo\").",
          "<b>Fusão dos resultados</b> por Reciprocal Rank Fusion (RRF), com reforço para as entidades encontradas.",
          "<b>Diversificação por MMR</b>, para não devolver várias fichas iguais.",
          "<b>Trilha de evidências:</b> cada resultado volta com o tipo, a nota e de qual busca veio, e o painel mostra isso ao usuário."
        ] },
        { h: "Agente de IA", ul: [
          "<b>LLM com ferramentas:</b> o Google Gemini chama funções Python para buscar contexto no RAG, calcular estatísticas, montar rankings de bairros, consultar fichas e trazer os dados reais de cada território.",
          "<b>Resiliente:</b> se um modelo estiver sem cota ou sobrecarregado, passa automaticamente para o próximo da lista.",
          "<b>Relatório:</b> gera um PDF personalizado com gráficos e envia por e-mail ao gestor responsável."
        ] },
        { h: "Qualidade da IA (medida)", ul: [
          "<b>Busca de informações (RAG): 81/100</b> em 323 perguntas com gabarito, incluindo erros de digitação e sinônimos.",
          "<b>Respostas do agente: 10 de 10</b> em perguntas com resposta conhecida.",
          "As notas aparecem no próprio painel."
        ] },
        { h: "Princípios e limites", ul: [
          "<b>Prevenção, não punição:</b> o objetivo é financiar o que tira pessoas da rota do crime antes da prisão.",
          "<b>Dados reais por território, nenhuma pessoa real:</b> os números por bairro são do ISP-RJ; as fichas individuais são fictícias, geradas para respeitar a LGPD e calibradas pelos números reais de cada delegacia.",
          "<b>Território não é culpado:</b> o painel fala da dinâmica criminal de um lugar, nunca dos seus moradores.",
          "<b>Premissas à vista:</b> efeito dos programas e custo da prisão são ajustáveis no simulador, e a recomendação sempre propõe um piloto com grupo de comparação."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Python + Plotly Dash:</b> painel interativo em que filtrar por zona, bairro, idade ou crime (ou clicar num gráfico) recalcula a página inteira; gráficos com a conclusão no título e simulador de orçamento.",
          "<b>JavaScript:</b> interações do painel no navegador e guia de três passos na primeira visita.",
          "<b>Scikit-learn:</b> índices TF-IDF e LSA (SVD) do RAG; classificação de perfil, risco e programa indicado.",
          "<b>ReportLab + Matplotlib:</b> relatório em PDF gerado no servidor, sem navegador.",
          "<b>Docker + Render:</b> a imagem baixa a base do ISP e monta o índice da IA durante o build; publicado no plano gratuito, com GitHub Actions mantendo o app acordado."
        ] }
      ]
    },

    {
      id: "altivo", cat: "agentes-py-js", title: "Altivo · Agente de IA com RAG para Atendimento e Vendas B2B",
      live: true,
      subtitle: "Do primeiro \"preciso alcançar 9 m\" até o vendedor certo ligando de volta, com fila, prazo e acerto medido",
      summary: "O Altivo é um agente de IA que atende os clientes de uma locadora de plataformas elevatórias. Ele tira dúvidas técnicas, indica a máquina certa para a altura e o local da obra, consulta a frota disponível, simula o orçamento e, quando o cliente quer fechar, passa a conversa para o vendedor certo da região, com fila, prazo de contato e briefing pronto. A equipe comercial ganha um copiloto e um painel, e o gestor acompanha a acurácia do assistente. A empresa é fictícia: catálogo, clientes, vendedores e documentos foram criados para o projeto. 🌐 <a href=\"https://altivo.onrender.com/\" target=\"_blank\" rel=\"noopener\">Acessar a aplicação</a>",
      stack: ["Python 3.12", "LangGraph", "Google Gemini", "RAG híbrido", "pgvector", "PostgreSQL 16", "dbt", "FastAPI", "SSE", "React 18", "TypeScript", "Vite", "Pydantic", "Langfuse", "Ragas", "pytest", "Docker", "Render", "GitHub Actions"],
      links: [
        { label: "Abrir o Altivo", url: "https://altivo.onrender.com/", primary: true },
        { label: "Repositório no GitHub", url: "https://github.com/Pantercode/Agente_IA_Rag_baixo_Harness/tree/main" }
      ],
      intro: ["Locar uma plataforma elevatória exige responder perguntas técnicas antes de qualquer preço: a máquina chega a 9 m? Passa numa porta de 80 cm? Pode rodar a diesel num galpão fechado? O Altivo responde isso na hora, com o cálculo feito por código e a fonte citada, e só chama um vendedor quando o cliente está pronto, levando junto o resumo da conversa. A ideia central é um <b>harness mínimo</b>: o modelo decide qual ferramenta usar, mas preço, especificação, score do lead e roteamento são calculados por funções testadas."],
      sections: [
        { h: "O que ele faz", ul: [
          "<b>Para o cliente:</b> responde sobre altura, alcance, carga, largura, piso, energia e treinamento; recomenda o equipamento com alertas de segurança; consulta a disponibilidade por filial e simula o orçamento com a combinação de tarifas mais barata e o frete; cita a fonte de políticas, normas e FAQ.",
          "<b>Encaminhamento:</b> qualifica o lead (score de 0 a 100) e passa para o vendedor certo, mostrando a contagem até ele ligar. Se a equipe da região estiver lotada, o cliente vê a posição na fila, que atualiza sozinha.",
          "<b>Para o vendedor:</b> um copiloto que responde sobre a própria meta, conversão e carteira, e um painel com a fila de atendimentos, o briefing de cada cliente e os botões <i>Assumir</i> e <i>Finalizar</i>. Ao finalizar, o próximo cliente compatível da fila é atribuído automaticamente.",
          "<b>Para o gestor:</b> ranking da equipe, receita por categoria, ocupação da frota, saúde do agente (cache, latência, falhas) e a acurácia do assistente."
        ] },
        { h: "Como o agente funciona", ol: [
          "<b>Classificação:</b> identifica a intenção e reescreve a pergunta para que ela faça sentido sozinha, sem depender do histórico.",
          "<b>Cache semântico:</b> perguntas de conhecimento estático que já foram respondidas (similaridade de 0,92 ou mais) voltam do cache, sem chamar o modelo.",
          "<b>Agente com ferramentas:</b> o Gemini escolhe entre 16 ferramentas, liberadas conforme o papel de quem pergunta (visitante, cliente, vendedor ou gestor), com limite de 5 passos por pergunta.",
          "<b>Cálculo por código:</b> tarifas, recomendação, score do lead e roteamento ficam em funções puras com testes; o modelo só escolhe e explica.",
          "<b>Resposta ao vivo:</b> a API envia o progresso de cada etapa por streaming (SSE), e a resposta chega com as fontes e os cartões de produto, comparativo ou orçamento."
        ] },
        { h: "RAG", ul: [
          "<b>Fontes:</b> 9 documentos próprios (políticas, FAQ, normas, logística) e 25 fichas técnicas geradas do catálogo.",
          "<b>Chunking:</b> por seção, de 300 a 800 tokens com sobreposição, um chunk por pergunta no FAQ e um cabeçalho com o documento e a seção.",
          "<b>Busca híbrida:</b> vetorial (embeddings do Gemini com índice HNSW no pgvector) e texto completo em português, fundidas por Reciprocal Rank Fusion, com reranker opcional.",
          "<b>Indexação incremental:</b> só reindexa o que mudou; se o modelo de embedding mudar, reindexa tudo e limpa o cache."
        ] },
        { h: "Fila e roteamento para o vendedor", ul: [
          "Cada vendedor atende alguns clientes ao mesmo tempo; quando ninguém elegível tem vaga, o cliente entra na fila, protegida por lock no Postgres.",
          "<b>Carteira primeiro:</b> quem já é cliente volta para o próprio vendedor, se ele tiver vaga.",
          "<b>Elegibilidade:</b> o vendedor precisa cobrir o estado e ter a senioridade do ticket (sênior acima de R$ 30 mil, <i>key account</i> acima de R$ 120 mil).",
          "<b>Pontuação:</b> especialidade, segmento, conversão em 90 dias e capacidade livre. Cada decisão fica registrada com os candidatos e as notas."
        ] },
        { h: "Segurança", ul: [
          "A identidade do cliente e do vendedor vem do token da sessão; nenhuma ferramenta aceita esses dados como argumento.",
          "O usuário do banco usado pelo agente só lê as tabelas finais do dbt e só escreve na própria área; os dados brutos ficam fora do alcance dele.",
          "Sessão assinada, limite de perguntas por minuto e testes para token adulterado, permissões por papel e tentativa de mudar as instruções do agente."
        ] },
        { h: "Acurácia medida", ul: [
          "<b>279 perguntas com gabarito</b>, a maioria calculada direto da ficha técnica (por exemplo, quantas pessoas cabem na plataforma de um modelo).",
          "Quatro suítes de avaliação: intenção, busca (acerto entre os 5 primeiros e posição média), ponta a ponta (ferramenta certa e fato certo na resposta) e Ragas, com o Gemini como juiz.",
          "Os resultados aparecem no próprio painel do gestor, ao lado dos números de produção: conversão dos clientes encaminhados, prazo de primeiro contato cumprido e avaliações positivas."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>LangGraph:</b> grafo do agente com classificação, cache, ferramentas, resposta e memória.",
          "<b>Google Gemini:</b> modelo do agente, modelo leve para classificação e briefing, e embeddings.",
          "<b>PostgreSQL 16 + pgvector:</b> dados do negócio, base de conhecimento com busca vetorial e de texto, memória, cache, leads e fila.",
          "<b>dbt:</b> transforma os dados em tabelas prontas para o copiloto e os painéis, com testes de qualidade.",
          "<b>FastAPI:</b> chat com streaming, painéis, fila, autenticação de demonstração e limite de uso.",
          "<b>React + TypeScript:</b> chat com régua de altura, cartões de produto, comparativo, orçamento e painel comercial, também no celular.",
          "<b>Langfuse e logs estruturados:</b> rastreio de cada etapa do agente, tokens e feedback dos usuários.",
          "<b>Docker + Render:</b> uma única imagem com front e API; ao subir, roda as migrations, gera os dados, executa o dbt e indexa a base."
        ] }
      ],
      images: [
        { src: "img/altivo-1.jpg", cap: "Recomendação: a régua mostra quais máquinas alcançam a altura pedida" },
        { src: "img/altivo-2.jpg", cap: "Encaminhamento: o vendedor da região é escolhido e a contagem mostra quando ele liga" },
        { src: "img/altivo-3.jpg", cap: "Painel do vendedor: meta, receita, frota, fila de atendimentos e equipe" },
        { src: "img/altivo-4.jpg", cap: "Acurácia e assertividade: avaliação offline ao lado dos números de produção" }
      ]
    },

    /* ===================== APPS SCRIPT ===================== */
    {
      id: "nba", cat: "appscript", title: "LLM Agentes NBA",
      live: true,
      summary: "Este projeto é um app web feito em Google Apps Script que mostra a performance de cerca de 2.200 jogadores da NBA, das temporadas 1996-97 a 2022-23, cada um com sua foto oficial. Ele também tem um analista de inteligência artificial generativa (Google Gemini) que responde perguntas em português consultando os dados reais, sem inventar números.",
      stack: ["Google Apps Script", "Google Gemini", "Python · pandas", "Google Planilhas", "HTML · CSS · JS", "clasp"],
      links: [{ label: "Abrir o app publicado", url: "https://script.google.com/macros/s/AKfycbxT9CaMSY7RgzVili2RFphbmQQG4v1WdfjhKCWUdZAmr-WloGE02BytxfFdbQJgZcO19Q/exec", primary: true }, { label: "Repositório no GitHub", url: "https://github.com/Pantercode/Agentes_atualiaveis" }],
      intro: ["O objetivo é transformar um dataset bruto de jogada a jogada (2,2 GB) em estatísticas por jogador e por temporada, e apresentá-las num app visual, gratuito e que roda 24 horas nos servidores do Google, sem precisar de servidor próprio nem de ferramenta de BI paga."],
      sections: [
        { h: "Objetivos do Projeto", ul: [
          "Calcular estatísticas por jogador a partir do play-by-play, porque o dataset do Kaggle não as traz prontas. As médias calculadas ficam a 0,1 ponto das oficiais (Kobe Bryant 2005-06: 35,5 contra 35,4).",
          "Processar o grande volume de dados localmente com Python e pandas e levar para a nuvem apenas o dado já agregado.",
          "Ligar cada jogador ao artigo certo da Wikipédia pelo id oficial da NBA no Wikidata, sem confundir homônimos.",
          "Criar um agente de IA que responde com base em consultas reais aos dados, usando chamada de funções.",
          "Manter custo zero e infraestrutura simples: tudo roda no Google (Apps Script, Planilhas, Cache), com deploy pelo clasp.",
          "Oferecer uma experiência cuidada no computador e no celular, com acessibilidade (teclado, leitores de tela, movimento reduzido)."
        ] },
        { h: "Arquitetura da Solução", ul: [
          "<b>Fonte:</b> dataset público wyattowalsh/basketball, no Kaggle.",
          "<b>Preparo (local):</b> o preparar_dados.py lê o play-by-play jogada a jogada e converte cada evento em estatística (pontos, arremessos, rebotes, assistências, roubos, tocos e erros).",
          "<b>Biografias:</b> o biografias.py consulta o Wikidata e liga 2.167 jogadores aos artigos da Wikipédia (1.253 em português e 914 traduzidos do inglês).",
          "<b>Carga:</b> os dados agregados são embutidos no projeto e enviados ao Google com o clasp.",
          "<b>Armazenamento:</b> no primeiro acesso, o app cria sozinho uma Planilha Google com os dados no Drive.",
          "<b>Backend:</b> o Code.gs lê a planilha, guarda os resultados em cache e expõe as funções do agente.",
          "<b>App:</b> a interface em HTML, CSS e JavaScript mostra a galeria, a ficha do jogador e os gráficos. O Gemini responde no chat com tabelas e as fotos dos jogadores citados."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Pipeline Python (pandas):</b> baixa o dataset do Kaggle, calcula as estatísticas a partir das jogadas e gera os arquivos de dados do app.",
          "<b>Google Apps Script:</b> backend e hospedagem do web app, gratuitos e sem servidor próprio.",
          "<b>Google Planilhas:</b> base de dados consultada pelo app e pelo agente.",
          "<b>Google Gemini:</b> analista de IA com chamada de funções (buscar_jogadores, performance_jogador, biografia_jogador, ranking_jogadores). Ele busca os números na planilha antes de responder e, se o modelo principal estiver sobrecarregado, o app tenta de novo e muda para um modelo mais leve.",
          "<b>Interface web:</b> galeria com busca instantânea e filtros (Em atividade, Top 75), ficha com médias, aproveitamento e totais, gráfico interativo por temporada (regular e playoffs), biografia com link da fonte e layout de celular com o chat em gaveta.",
          "<b>Wikidata e Wikipédia:</b> fonte das biografias, traduzidas pelo LanguageApp quando só existem em inglês.",
          "<b>CDN da NBA:</b> fonte das fotos oficiais dos jogadores.",
          "<b>clasp:</b> envia o código e publica novas versões mantendo a mesma URL."
        ] }
      ]
    },
    {
      id: "atlas", cat: "appscript", title: "LLM Agentes Atlas",
      live: true,
      summary: "Este projeto é um app web feito em Google Apps Script que mostra um mapa interativo de igualdade social dos 27 estados e 5.570 municípios brasileiros. Cada lugar aparece com sua bandeira oficial, e há 13 indicadores sociais e econômicos para pintar o mapa de calor. O app também tem um analista de inteligência artificial generativa (Google Gemini), que conta a história do nome de cada lugar e faz diagnósticos de desigualdade em português com base nos números reais do IBGE, sem inventar estatísticas.",
      stack: ["Google Apps Script", "Google Gemini", "D3.js", "APIs do IBGE", "Wikidata", "clasp"],
      links: [{ label: "Abrir o app publicado", url: "https://script.google.com/macros/s/AKfycbwIjbG9DX2GUEa0kLKeMOSr-ii15mqdJoupO65JxqBYzqppR-Ble_JvLGywpw4iVVkh/exec", primary: true }, { label: "Repositório no GitHub", url: "https://github.com/Pantercode/mapa_igualdade_social_Brasil" }],
      intro: ["O objetivo é reunir dados públicos espalhados em várias fontes (IBGE, PNUD, Wikidata e Wikipédia) num único app visual. Ele é gratuito e roda 24 horas nos servidores do Google, sem servidor próprio, banco de dados nem ferramenta de BI paga."],
      sections: [
        { h: "Objetivos do Projeto", ul: [
          "Cruzar ao vivo dados oficiais de fontes diferentes: Censo 2022, PIB dos Municípios, IBGE Cidades, PNUD e Wikidata. Tudo fica ligado pelo código IBGE de cada município, sem confundir cidades de mesmo nome.",
          "Tornar a desigualdade visível, não só a média. O app mostra alfabetização por cor/raça e por sexo, com a diferença em pontos percentuais. Exemplo: em Belo Horizonte, 98,7% entre brancos contra 94,1% entre indígenas.",
          "Criar um Índice de Igualdade (0 a 100) que resume IDH, educação, saúde, saneamento e pobreza num número só, comparando cada município com os demais do mesmo estado.",
          "Levar a bandeira de cada estado e município até o usuário, buscando as imagens no Wikidata e no Wikimedia Commons.",
          "Usar IA generativa com dados reais. O Gemini recebe os indicadores e os rankings do lugar antes de responder e cita os números com ano e fonte.",
          "Manter custo zero e infraestrutura simples: tudo roda no Google (Apps Script e Cache), com deploy pelo clasp.",
          "Oferecer uma experiência visual fora do comum no computador e no celular. Há zoom animado ao entrar num estado, municípios que aparecem em onda a partir do clique, cartão flutuante com bandeira animada e bandeira em 3D que inclina com o mouse. O app tem atalhos de teclado e respeita a preferência de movimento reduzido."
        ] },
        { h: "Arquitetura da Solução", ul: [
          "<b>Fontes:</b> APIs públicas do IBGE (Malhas, Agregados/SIDRA, Pesquisas e Localidades), Wikidata (SPARQL), Wikimedia Commons e Wikipédia.",
          "<b>Carga sob demanda:</b> ao abrir, o app baixa só os estados. Os municípios de um estado (contornos, indicadores e bandeiras) são baixados na primeira vez que o usuário entra nele e ficam em memória.",
          "<b>Consultas em lote:</b> os indicadores municipais são pedidos em blocos de 80 municípios, com 4 requisições em paralelo. Minas Gerais, por exemplo, tem 853 municípios.",
          "<b>Plano B pelo servidor:</b> se o navegador não consegue acessar as APIs em até 20 segundos (por exemplo, numa rede corporativa), os dados passam a ser buscados pelo próprio servidor do Google, com cache de 6 horas e acesso restrito a uma lista de domínios permitidos.",
          "<b>Backend:</b> o Code.gs entrega a página, chama o Gemini com a chave guardada nas Propriedades do script (nunca no navegador) e guarda as respostas em cache.",
          "<b>App:</b> a interface em HTML, CSS e JavaScript (D3.js) desenha o mapa, a legenda com a distribuição dos valores, o painel do lugar e o chat."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Google Apps Script:</b> backend e hospedagem do web app, gratuitos e sem servidor próprio.",
          "<b>APIs do IBGE:</b> contornos dos estados e municípios, Censo 2022 (população, área, densidade, alfabetização por cor/raça e sexo), PIB e sua divisão por setor, mortalidade infantil, escolarização, emprego formal, salário médio, saneamento e renda.",
          "<b>Wikidata e Wikimedia Commons:</b> bandeiras e brasões municipais, IDH municipal e o link do artigo certo na Wikipédia.",
          "<b>Wikipédia:</b> resumo de cada estado e município.",
          "<b>Google Gemini:</b> analista de IA com três modos: <i>História do nome</i> (etimologia, linha do tempo e significado da bandeira, usando a busca do Google como fonte e listando os links), <i>Diagnóstico de igualdade</i> (onde está a desigualdade, os pontos fortes e três prioridades de política pública) e <i>Chat livre</i> (perguntas sobre o lugar selecionado). Se um modelo não estiver disponível, o app passa automaticamente para o próximo da lista.",
          "<b>D3.js:</b> desenho do mapa, zoom animado, escalas de cor e gráficos de evolução no tempo. A biblioteca fica embutida no projeto para não depender de site externo.",
          "<b>clasp:</b> envia o código do VS Code para o Apps Script e publica novas versões mantendo a mesma URL."
        ] },
        { h: "Interface web", ul: [
          "Mapa de calor com 13 indicadores.",
          "Cartão flutuante com bandeira, valor e posição no ranking.",
          "Legenda com distribuição, mediana, razão entre os 10% do topo e os 10% da base, e os 5 melhores e 5 piores.",
          "Painel com três abas (Visão geral, Igualdade, e História &amp; IA).",
          "Busca instantânea dos 5.570 municípios (Ctrl K).",
          "Layout de celular com o painel em gaveta."
        ] }
      ]
    },

    /* ===================== LANGCHAIN ===================== */
    {
      id: "revisa-in", cat: "langchain", title: "Revisa.In",
      live: true,
      summary: "O revisa.in é um app web que analisa perfis do LinkedIn com inteligência artificial generativa (Google Gemini), como um especialista sênior em Recrutamento e Seleção faria. A pessoa cola o link do perfil, informa o cargo que busca e, de preferência, envia o PDF que o próprio LinkedIn gera. Em menos de um minuto e meio, recebe um relatório visual com nota por seção, leitura da trajetória nas empresas, skills a desenvolver, textos reescritos prontos para colar e um plano de ação.",
      stack: ["Python", "FastAPI", "LangChain", "Google Gemini", "Pydantic", "HTML · CSS · JS", "Render"],
      links: [{ label: "Abrir o Revisa.In", url: "https://analisador-linkedin.onrender.com/", primary: true }, { label: "Repositório no GitHub", url: "https://github.com/Pantercode/analisador_linkedin" }],
      intro: ["O objetivo é transformar um perfil do LinkedIn em um diagnóstico prático e embasado. Antes de avaliar, a IA pesquisa na internet o que o mercado pede hoje para aquele cargo. O app funciona para qualquer profissão, roda 24 horas na nuvem e tem custo zero de infraestrutura."],
      sections: [
        { h: "Objetivos do Projeto", ul: [
          "Avaliar perfis de qualquer área (saúde, direito, vendas, engenharia, educação, tecnologia...) com os critérios de uma triagem real: aparecer nas buscas de recrutadores, clareza em poucos segundos, competências comprovadas, senioridade e sinais de alerta.",
          "Basear as recomendações em dados atuais de mercado. Uma etapa de pesquisa com a Busca Google integrada ao Gemini levanta skills, ferramentas, palavras-chave e certificações pedidas para o cargo e mostra as fontes consultadas.",
          "Contar a história profissional da pessoa: tempo em cada empresa, descrição de cada empresa e uma linha do tempo em capítulos, com cada experiência reescrita no formato que funciona melhor no LinkedIn.",
          "Garantir respostas confiáveis. A saída da IA segue um formato estruturado e validado, a IA nunca inventa números (usa marcadores como [X%] para a pessoa preencher) e só usa fatos do próprio perfil.",
          "Contornar o bloqueio do LinkedIn de forma legítima. O caminho principal é o PDF oficial do perfil. Sem ele, o app busca as informações públicas do perfil na internet e faz uma análise parcial, deixando isso claro no relatório.",
          "Manter custo zero e infraestrutura simples: API gratuita do Gemini, hospedagem gratuita no Render e deploy automático a cada push no GitHub.",
          "Oferecer uma experiência cuidada no computador e no celular, com gráficos interativos, PDF personalizado com a marca e acessibilidade (teclado, leitores de tela, movimento reduzido)."
        ] },
        { h: "Arquitetura da Solução", ul: [
          "<b>Entrada:</b> link do perfil, cargo desejado e, opcionalmente, o PDF exportado do LinkedIn ou o texto colado.",
          "<b>Leitura do perfil:</b> o extractor.py extrai o texto do PDF com pypdf e tenta ler a página pública com httpx e BeautifulSoup. Se o LinkedIn bloquear e não houver PDF, uma cadeia do LangChain usa o Gemini com Busca Google para encontrar as informações públicas daquele perfil exato, sem confundir pessoas com nomes parecidos.",
          "<b>Etapa 1, pesquisa de mercado:</b> o Gemini pesquisa na internet o que o mercado pede para o cargo e devolve um briefing com as fontes.",
          "<b>Etapa 2, análise:</b> o Gemini avalia o perfil com base nessa pesquisa e devolve uma resposta estruturada, validada por modelos Pydantic. Se a resposta vier incompleta, a cadeia tenta de novo automaticamente.",
          "<b>Backend:</b> o FastAPI recebe a requisição, aplica o limite de uso (5 análises a cada 10 minutos por pessoa, sem contar falhas da IA) e entrega a API e as páginas do app.",
          "<b>App:</b> a interface em HTML, CSS e JavaScript puro monta o relatório com gráficos em SVG e permite baixar o PDF personalizado.",
          "<b>Hospedagem:</b> o Render publica o app a partir do GitHub. A chave da API fica em variável de ambiente e nunca vai para o repositório."
        ] },
        { h: "Componentes Principais", ul: [
          "<b>Python + FastAPI:</b> backend, leitura de PDF, limite de uso, novas tentativas e entrega das páginas.",
          "<b>LangChain:</b> organiza três cadeias reutilizáveis: busca pública do perfil; pesquisa de mercado com fontes; análise com saída estruturada e nova tentativa automática.",
          "<b>Google Gemini (API gratuita):</b> analista de IA com papel de especialista em R&amp;S. Usa a Busca Google como ferramenta para pesquisar o mercado em tempo real.",
          "<b>Pydantic:</b> define o formato exato da resposta da IA (notas de 0 a 100, anos por empresa, níveis de skills), garantindo que os gráficos sempre recebam dados válidos.",
          "<b>PDF personalizado:</b> relatório com capa da marca revisa.in, cabeçalho, rodapé, numeração de páginas e layout próprio para impressão.",
          "<b>Layout responsivo:</b> testado em telas de celular de 360 px e 390 px, com gráficos que se adaptam e respondem ao toque.",
          "<b>Render:</b> hospedagem gratuita com HTTPS e deploy automático a cada git push."
        ] },
        { h: "Interface web", ul: [
          "Página inicial com efeitos visuais e gráficos de exemplo.",
          "Formulário com envio do PDF e botão \"Tentar de novo\" quando a análise falha.",
          "Relatório com medidor da nota geral e indicadores de encontrabilidade, clareza, prova de resultados e aderência ao cargo.",
          "Gráfico de tempo em cada empresa com o cartão da empresa e linha do tempo em capítulos.",
          "Gráfico de rosca dos pontos fortes e barras das skills (hoje × esperado).",
          "Cargos compatíveis, headlines, Sobre reescrito, palavras-chave e ideias de posts."
        ] }
      ]
    }
  ]
};
