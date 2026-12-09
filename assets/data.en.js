/* English version of the portfolio content.
   Each entry here overrides the matching text in data.js when the site is in English
   (see assets/i18n.js). Links, images, embeds and ids stay in data.js.
   - person/ai: fields replaced as-is.
   - skillGroups/career/courses/education/languages: same order as in data.js.
   - categories/projects: keyed by id. In projects, "links" and "images" are lists of
     labels/captions in the same order as in data.js; "sections" replaces the whole list.
   - terms: translation of technology tags that are written in Portuguese. */

window.PORTFOLIO_EN = {
  person: {
    role: "Data Supervisor",
    tagline: "Analytics Engineering · Generative AI, LLM and RAG · Data Analysis",
    location: "Belo Horizonte, MG · Brazil",
    bioTitle: "About me",
    bio: "I'm a technical data leader who combines leading the team with building the solutions directly. At Shopee, as Data Supervisor for SOC MG4, I set the team's architecture and technical standards and build alongside it: Presto SQL queries on DataSuite, Python automations integrated with SeaTalk and Google Apps Script applications that bring People, HSE, Planning, PCP and logistics KPIs to decision-makers. I also guide the team technically, organize the demand pipeline and develop people through 1:1s and mentoring.\n\nMy foundation is Analytics Engineering. At DUX Company, I designed and implemented the Gold and Diamond layers of the Data Lakehouse with dbt, BigQuery and CI/CD, serving FP&A, credit and collections, logistics, S&OP, controllership and CX. I work with dimensional modeling, SCD Type 2, data contracts, semantic layers and Write-Audit-Publish, so no number reaches the business without passing tests.\n\nIn generative AI, I build AI agents and RAG applications from scratch that are live in production: hybrid search with pgvector, tool calling, Text-to-SQL and answers with cited sources, with accuracy measured through automated evaluation, using LangGraph, LangChain and Google Gemini. The projects in this portfolio show how I work, from pipeline to deploy, with the code open on GitHub. More than 6 years across operations management and data, at companies such as Shopee, Vale, Saúde Petrobras and DUX Company."
  },

  skillGroups: [
    "Analytics Engineering",
    "Generative AI, LLM and RAG",
    "Data Engineering and Orchestration",
    "Databases and Data Warehouses",
    "Languages and Python",
    "Data Analysis, BI and Visualization",
    "Cloud",
    "Automation and Low-code",
    "Web"
  ],

  career: [
    { role: "Data Supervisor", period: "Aug 2026 – present", place: "Contagem, MG",
      text: "Hired to lead the technical data area of SOC MG4 (COP structure), responsible for leading the data team and for the analytical intelligence of People, HSE, Planning, PCP and Logistics Operations (Inbound, Conveyors/Sorting and Outbound). I guide the team technically, set the demand-management policy and develop people through structured 1:1s and mentoring." },
    { role: "BI Analyst | Analytics Engineer", period: "Sep 2024 – Aug 2026", place: "Remote",
      text: "Architecture of the Gold and Diamond layers of the Data Lakehouse with dbt and CI/CD, supporting FP&A, Credit and Collections, Logistics, S&OP, Accounting and Controllership, Costs and CX." },
    { role: "BI Analyst (Analytics Engineer)", period: "Jul 2024 – Sep 2024", place: "Remote",
      text: "Data projects for corporate clients such as Bunge, Audi, Record and Simplic: SQL modeling integrated with Databricks, Python automations and Power BI dashboards." },
    { role: "Senior Health Data Analyst", period: "Jan 2024 – Aug 2024", place: "Remote",
      text: "Health Analytics: normalization of hospital data, processing with PySpark, health KPIs in Power BI and machine learning models in Python." },
    { role: "Data Specialist II", period: "Apr 2023 – Sep 2023", place: "Nova Lima, MG",
      text: "Analytics for restructuring projects: PySpark and Databricks, strategic KPIs in Power BI and automations with Power Apps, Power Automate and VBA." },
    { role: "Data Analyst", period: "Jan 2023 – May 2023", place: "Remote",
      text: "ETL in PL-SQL, T-SQL and Python, marketing analytics with Google Analytics and dashboards in Power BI, Looker, Tableau and MicroStrategy." },
    { role: "Data Analyst I", period: "Jun 2022 – Mar 2023", place: "Remote",
      text: "Complaint management platform with Azure Functions, CosmosDB, Docker, Kubernetes and Power Platform; end-to-end solutions for retail." },
    { role: "Store Supervisor", period: "Oct 2020 – Jun 2022", place: "Ipatinga, MG",
      text: "Branch management: team leadership, sales targets, financial management and tax compliance, tracked through KPIs." }
  ],

  ai: {
    greeting: "Hi! I'm the assistant for Marcell's portfolio. I can explain any project, the stack he uses or his career path. What would you like to know?",
    suggestions: ["Which projects use generative AI?", "Which languages does he speak?", "Show me a Power BI dashboard", "Summarize Marcell's career"]
  },

  education: [
    { degree: "Associate Degree in Data Architecture", school: "UNOPAR · Universidade Norte do Paraná", period: "2022 – 2024" },
    { degree: "Executive MBA in Business Intelligence, Big Data, Analytics and Data Science", school: "Anhanguera Educacional", period: "2023 – 2024" },
    { degree: "Executive MBA in Data Analysis", school: "Anhanguera Educacional", period: "2023 – 2024" },
    { degree: "Bachelor's Degree in Business Administration", school: "Federal Institute of Southeast Minas Gerais", period: "2018 – 2022" }
  ],

  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Professional working · currently studying at Cultura Inglesa" },
    { name: "Spanish", level: "Basic" }
  ],

  courses: [
    { name: "Analytics Engineering Program", detail: "Indicium AI · 2025" },
    { name: "AI Engineering Program · Parts 1 and 2", detail: "Indicium AI · 2025 – 2026" },
    { name: "Xperium Power BI · Express Track", detail: "Track 1 · Power BI Fundamentals" },
    { name: "Excel Expert", detail: "Certificate" },
    { name: "Xperium Power BI · Full Track", detail: "Complete Power BI Course" },
    { name: "MySQL · Full Track", detail: "SQL with Oracle's MySQL Server program · Alura" },
    { name: "SQL Server · Full Track", detail: "SQL with Microsoft SQL Server 2017 program · Alura" },
    { name: "Python · Full Track", detail: "Learn to program in Python with Object Orientation program · Alura" }
  ],

  categories: {
    web: "Web Applications",
    visao: "Computer Vision",
    appscript: "AI Agents · Apps Script",
    "agentes-py-js": "AI Agents · Python · JavaScript",
    kafka: "Kafka · Streaming"
  },


  terms: {
    "Modelagem Dimensional (Kimball)": "Dimensional Modeling (Kimball)",
    "SCD Tipo 2": "SCD Type 2",
    "Arquitetura Medalhão": "Medallion Architecture",
    "Agentes de IA": "AI Agents",
    "Busca híbrida": "Hybrid search",
    "Visão multimodal": "Multimodal vision",
    "API pública": "Public API",
    "Finanças": "Finance",
    "Logística": "Logistics",
    "Simulação": "Simulation",
    "Séries temporais": "Time series",
    "Geração de PDF": "PDF generation",
    "Score de risco": "Risk score",
    "Coorte": "Cohort",
    "RAG híbrido": "Hybrid RAG",
    "Google Planilhas": "Google Sheets",
    "APIs do IBGE": "IBGE APIs",
    "API ComexStat": "ComexStat API",
    "Texto-para-SQL": "Text-to-SQL",
    "Liderança": "Leadership",
    "Gestão por indicadores": "KPI-based management"
  },

  projects: {
    /* ===================== POWER BI ===================== */
    "crime-mg": {
      title: "Crime in Minas Gerais",
      summary: "Public safety dashboard for Minas Gerais with 12 years of incidents pulled from the CGE-MG public API: rapes, homicides, robberies and kidnappings, attempted and completed. DAX measures compare year over year and month over month and compute daily, monthly and yearly averages by municipality.",
      links: ["Data source (CGE-MG)"],
      sections: [
        { h: "1. Records", p: ["We surveyed the total number of police reports by city, with daily, monthly and yearly analyses. We also compared the current year with the previous one, month by month."] },
        { h: "2. Rapes", p: ["We carried out a comprehensive analysis of rape cases, including both attempts and completed acts. This detailed analysis covers every possible form of the crime. The data was examined yearly and also broken down by city, giving a broad and detailed view of these incidents."] },
        { h: "3. Homicides", p: ["In this section, we analyzed the number of attempted and completed homicides. We made daily, monthly and yearly comparisons, breaking the data down by municipality for a more detailed understanding of these events."] },
        { h: "4. Kidnappings", p: ["In this segment, we carried out a detailed analysis and yearly tracking of attempted kidnappings. It includes daily, monthly and yearly averages per municipality, as well as a breakdown by city, for a more complete view of how often kidnappings occur."] },
        { h: "5. Robberies", p: ["We carried out a detailed survey of robberies, both attempted and completed. The analysis covers yearly, monthly and quarterly data, including the percentage and average of robberies. It gives a comprehensive overview of how often these crimes occur."] },
        { h: "6. Overall", p: ["Finally, we carried out an overall analysis covering all crime types against the total number of occurrences. It shows the total, the maximum and the average percentage of crimes, with detailed daily, monthly and yearly data."] }
      ]
    },
    "ambev": {
      title: "AMBEV Financial Analysis",
      summary: "Ambev's income statement for 2017 to 2019, rebuilt from its public Investor Relations filings: revenue, COGS, gross profit, operating expenses, EBIT, financial result and taxes. It includes a DAX scenario simulator that applies percentage changes to revenue, cost and expenses and shows the impact on margin and EBIT.",
      links: ["AMBEV reports (Investor Relations)"],
      sections: [
        { h: "1. Income Statement (DRE)",
          p: ["To improve the analysis of the Income Statement for 2017, 2018 and 2019, the first step is to categorize revenues and expenses correctly. Here is a structured way to approach the analysis based on the listed items:"],
          ul: [
            "<b>Revenue from Sales of Goods and/or Services:</b> Analyze sales trends over the three years and identify any growth or decline pattern.",
            "<b>Cost of Goods and/or Services Sold:</b> Assess how costs evolve relative to sales and calculate the gross margin.",
            "<b>Gross Profit:</b> Derive gross profit by subtracting the cost of goods/services sold from total sales revenue.",
            "<b>Operating Expenses/Income:</b> Include items such as Selling Expenses and General and Administrative Expenses, among others, to calculate operating profit.",
            "<b>Other Operating Income and Expenses:</b> Consider non-recurring or extraordinary effects.",
            "<b>Impairment Losses:</b> Identify any asset write-downs that may have affected results.",
            "<b>Equity Method Result:</b> Where applicable, analyze contributions from investments in other companies.",
            "<b>Result Before Financial Result and Taxes:</b> Summarize operating results before financial expenses and taxes.",
            "<b>Financial Result:</b> Deduct Financial Expenses from Financial Income to understand the impact of financial activities.",
            "<b>Result Before Income Taxes:</b> Calculate profit before taxes.",
            "<b>Current Income Tax and Social Contribution:</b> Calculate the effect of taxes on profit."
          ] },
        { h: "2. Financial Simulator", p: ["In this step, I built a simulator where users can make their own comparisons. It lets them adjust parameters to simulate results based on percentage changes in revenue, cost and expenses. It also shows the variance between actual and simulated results, highlighting the increase in revenue (Revenue var), the reduction in costs (Cost var), the increase in margin (Margin var) and in expenses (Expense var), leading to an increase in EBIT (EBIT var)."] }
      ]
    },
    "israel-palestina": {
      title: "Israel and Palestine Conflict",
      summary: "Analysis of fatalities in the Israel and Palestine conflict from a public Kaggle dataset: victims by nationality, age group (a calculated column following international standards), gender, district, type of ammunition and type of injury, with cross-filtering and daily, monthly and yearly trends.",
      links: ["Dataset on Kaggle"],
      sections: [
        { h: "1. Fatalities", p: ["I conducted a thorough analysis of fatalities from different perspectives, including the victims' nationality and total fatalities at daily, monthly and yearly levels. I also built several filters for detailed analysis by criteria such as the type of ammunition involved, the victims' place of residence, the affected districts, the type of injury and the year.", "This multidimensional approach aims to give a comprehensive view of fatalities in the context of the conflict, helping identify significant patterns, correlations and trends that contribute to a deeper understanding of its human implications."] },
        { h: "2. Age group", p: ["In this step, I created a calculated column that turns ages into age groups following recognized international standards. It allows deeper analysis, making it easier to filter and analyze fatalities by geographic region, age group, percentage by age group, percentage by gender, type of ammunition used, victims' citizenship and the type of injury that caused the death.", "This enriched approach gives a more detailed understanding of the victims' characteristics and of the events related to the fatalities. It contributes to a more complete and contextualized view of the conflict's human impact, which can be essential to assess its implications and look for appropriate solutions."] },
        { h: "3. Districts", p: ["In this analysis, we focused on fatalities in different districts, with a specific focus on the nationality of the people who died. We used filters to identify those responsible for the fatalities, whether radical groups or Israeli military forces. Because of the large number of deaths in a short period, a significant share of cases was categorized as \"not reported\".", "After a detailed analysis of name origins, we found that about 85% of fatalities are related to Palestinian origin. We also built filters to distinguish whether fatalities are associated with hostile groups, that is, caused by radicals. The data can also be filtered by year, allowing a time-based analysis of fatalities throughout the conflict.", "This analysis offers a comprehensive, structured view of the fatalities, helping identify trends, patterns and relevant information that contribute to understanding the human impact of this complex conflict."] }
      ]
    },
    "polos": {
      title: "Customer Performance and Revenue by Learning Center",
      summary: "Sales performance dashboard for education centers: payments and sign-ups by week, month and year; conversion by state, center, city, sales channel and admission type; overdue invoices and the average time between sign-up and payment.",
      sections: [
        { h: "1. Payments and Sign-ups", p: ["I surveyed payments in detail on a weekly, monthly and yearly basis. The analysis considered the state, the learning center, the city, the sales channel, the admission method and the conversion value."] },
        { h: "2. Student Analysis", p: ["A detailed analysis of students: the total number of students by gender (male and female), the number of overdue and late payment slips, conversion by gender and, finally, a breakdown by state covering sign-ups and payments."] },
        { h: "3. Weeks and Centers", p: ["I analyzed weekly sign-ups, the average time to pay payment slips and the number of days between sign-up and payment."] }
      ]
    },
    "faturamento-clientes": {
      title: "Revenue and Customer Analysis",
      summary: "Revenue and customer-base dashboard for an internet provider, in four pages: revenue and margin by plan and city, customer base trends, voluntary and involuntary churn, an ABC curve of cities using the Pareto principle, and a loss funnel.",
      sections: [
        { h: "1. Revenue", p: ["Here I assess revenue over time, by month and city. I also examine sales margin and revenue by plan, highlighting performance by city."] },
        { h: "2. Customers", p: ["Here I assess customer evolution on a yearly, monthly, quarterly and daily basis. I highlight the share of voluntary churn, when a customer chooses to leave their internet plan within 1 year, and involuntary churn, caused by dissatisfaction such as poor service or plan suspension for non-payment."] },
        { h: "3. Pareto", p: ["Here I use the Pareto method to rank cities using ABC classification, based on the revenue each one generates. I also examine the specific customers who contribute significantly to sales."] },
        { h: "4. Funnel", p: ["In this section, I examine churn by month, city and year."] }
      ]
    },
    "ecommerce": {
      title: "E-commerce Analysis",
      summary: "E-commerce sales dashboard with public Kaggle data: revenue trends by category, rankings by city and by seller, margin compared with the previous month, and freight analysis by country, region and category.",
      sections: [
        { h: "1. Sales Evolution", p: ["We analyzed revenue by category, assessed trends over time and ranked sales by city and by seller. I also examine the margin percentage, comparing the current value with the previous month."] },
        { h: "2. Shipping", p: ["In this section, I analyze shipping by country, with filters by month, product category, city and region. I also run an exploratory analysis focused on the highest shipping costs."] }
      ]
    },
    "covid-pbi": {
      title: "SARS-CoV-2 (Covid-19) Analysis",
      summary: "Covid-19 time-series dashboard with public data: deaths and cases by country and month, case fatality rate (deaths over cases), cumulative cases and an interactive ranking of how the disease spread in each country.",
      sections: [
        { h: "1. Deaths", p: ["In this step, I assess fatalities by month and by country over time. I compare fatalities with the number of cases and track the ratio of deaths to total cases."] },
        { h: "2. KPI", p: ["An analysis of how cases evolved, based on tables with time-series data on the spread of Covid, plus a comparison of cumulative cases."] },
        { h: "3. Cases", p: ["An interactive ranking that shows how the disease actually progressed in each country over time."] }
      ]
    },
    "bebidas": {
      title: "Drinks Around the World",
      summary: "Dashboard of worldwide alcohol consumption by country, with public Kaggle data: spirits, wine and beer in absolute and percentage terms, including countries with religious restrictions on drinking and each one's typical beverage.",
      sections: [
        { h: "1. Alcoholic drinks", p: ["In this step, I quantify the consumption of different types of drinks, such as spirits, wine, beer and draft beer, and assess overall alcohol consumption worldwide."] },
        { h: "2. Percentage and Total Analysis", p: ["Here I assess the absolute total and the percentage values for each country."] }
      ]
    },

    /* ===================== METABASE ===================== */
    "comexstat": {
      title: "Integrated Analysis of Brazilian Imports via the ComexStat API",
      summary: "Foreign trade pipeline with official data: Python extraction from the ComexStat API (imports by municipality, product, country of origin, FOB value, quantity and transport mode), normalized load into PostgreSQL and Metabase dashboards with yearly trends, top 10 countries and municipalities, and share by transport mode.",
      links: ["GitHub repository", "Project PDF"],
      sections: [
        { h: "Process Steps", ol: [
          "<b>Data Extraction via API:</b> Python scripts accessed the ComexStat API, collecting detailed import and export data by municipality, product, FOB value, quantity and transport mode.",
          "<b>Database Storage:</b> The extracted data was transformed and normalized before being loaded into a PostgreSQL database, allowing efficient queries and integration with analytics tools.",
          "<b>Analysis with Metabase:</b> The database was connected to Metabase, where visualizations and dashboards were built to make the data easier to interpret. Each chart was designed to provide strategic insights into Brazilian foreign trade."
        ] },
        { h: "Total FOB Value Imported per Year", ul: ["Shows how the total value of Brazilian imports has evolved over the years.", "Helps identify macroeconomic trends and the impact of trade policies.", "Highlights years of significant growth or decline in imports."] },
        { h: "Number of Products Imported per Year", ul: ["Shows the total quantity of products imported each year.", "Helps understand the physical volume of imports, regardless of monetary value.", "Useful for spotting changes in consumption and dependence on inputs."] },
        { h: "Top Countries of Origin for Imports (Top 10)", ul: ["Shows the ten countries that exported the most to Brazil in the period analyzed.", "Shows how concentrated imports are by country of origin.", "Essential to assess trade dependence on specific nations."] },
        { h: "Share of Imports by Transport Mode", ul: ["Shows the share of each logistics mode (sea, air, road, etc.).", "Helps understand the dominant infrastructure for imports.", "Reveals the importance of sea freight in Brazil's international trade."] },
        { h: "Top Importing Municipalities (Top 10)", ul: ["Lists the Brazilian municipalities with the highest import volume in FOB value.", "Makes it easier to identify strategic logistics and industrial hubs in the country.", "Useful for investment decisions in infrastructure and foreign trade."] }
      ]
    },

    /* ===================== PYTHON ===================== */
    "pop-carceraria": {
      title: "Prison Population of Minas Gerais",
      summary: "Exploratory analysis in Python of the prison population of Minas Gerais: data cleaning and typing, descriptive statistics, distribution of inmates by prison and city, and an interactive Plotly time series, with a plain-language reading of each chart for a non-technical audience.",
      links: ["PDF generated from the Jupyter Notebook"],
      sections: [
        { ul: [
          "<b>Data Acquisition and Cleaning:</b> First, we acquired data from a reliable source, ensuring relevance and accuracy. The data is then cleaned to remove inconsistencies or missing values, preparing it for analysis.",
          "<b>Data Overview:</b> We present a first look at the data in a well-structured table, giving a snapshot of columns such as 'Penitenciaria' (Penitentiary), 'Cidade' (City), 'Detentos' (Inmates) and others, which include counts and categorical data.",
          "<b>Initial insights:</b> basic statistics summarize the central tendency, spread and shape of the dataset's distribution, including mean, median and standard deviation, for an initial understanding of the data.",
          "<b>Detailed analysis:</b> we dig deeper into the data with visual representations.",
          "<b>Histograms:</b> show the frequency distribution of inmates across penitentiaries, illustrating the most and least crowded facilities.",
          "<b>Bar charts:</b> compare the number of inmates across cities, highlighting areas with the highest concentration of the prison population.",
          "<b>Time-series analysis:</b> a line chart with a range slider gives a dynamic view of the population trend over time.",
          "<b>Conclusion:</b> Each visualization comes with a short interpretation, pointing out key findings such as population peaks or anomalies."
        ] },
        { p: ["This notebook was designed to be accessible to a broad audience, with clear visualizations and explanations that require no technical background. The goal is to inform policy decisions, resource allocation and public awareness of the prison system in Minas Gerais."] }
      ]
    },
    "violencia-mulher": {
      title: "Violence Against Women",
      summary: "Pipeline on violence against women in Minas Gerais from 2013 to 2023: PySpark ETL of 10 CSV files, a star schema with calendar, municipality and fatality dimensions, Parquet files in Google Cloud Storage, load into BigQuery and analysis in Power BI.",
      links: ["PDF generated from the Jupyter Notebook"],
      sections: [
        { p: ["The PySpark ETL reads the 10 CSV files and merges them into a single dataset, removes null or blank records, standardizes column names and converts the victim count from text to integer. It then builds the star schema (Calendar, Municipality and Fatality dimensions), writes the tables as Parquet to Google Cloud Storage and loads them into BigQuery, where Power BI consumes them."] }
      ],
      images: [
        "Parquet tables stored in the Cloud Storage bucket",
        "Tables created in BigQuery from the bucket",
        "Structural diagram of how the project was built"
      ]
    },
    "pyspark-cotacoes": {
      title: "Stock Quotes · PySpark Pipeline with Airflow and Docker",
      subtitle: "Incremental load with validation, quarantine and reprocessing of failed records only",
      summary: "A PySpark pipeline orchestrated by Apache Airflow that fetches daily stock quotes (IBM, AAPL, MSFT) from the Alpha Vantage API and writes them through raw → staging → intermediate → marts layers, all running in Docker. The load is incremental: it only processes what is new or what failed in a previous run. Data that is already validated is neither reprocessed nor rewritten, and invalid records go to quarantine with the reason.",
      links: ["GitHub repository"],
      sections: [
        { h: "Solution Architecture", pre: "Alpha Vantage API\n      │\n      ▼\nraw          JSON as returned by the API (never changed)\n      │\n      ▼\nstaging      typed table, one row per stock/day\n      │\n      ▼\nintermediate validation ─┬─ valid   → int_cotacoes_validadas\n                         ├─ invalid → int_quarentena (with the reason)\n                         └─ status  → controle_processamento\n      │\n      ▼\nmarts        mart_cotacoes_diarias · mart_resumo_mensal\n\nAirflow DAG: raw >> staging >> intermediate >> marts" },
        { h: "Layers and Tables", ul: [
          "<b>raw:</b> the API response as returned, partitioned by <code>run_id</code>. Never changed.",
          "<b>staging · stg_cotacoes_diarias:</b> one row per stock/day, already typed. Values that fail to convert become null.",
          "<b>intermediate · int_cotacoes_validadas:</b> only records that passed validation, partitioned by stock and trading date.",
          "<b>intermediate · int_quarentena:</b> rejected records with the list of errors.",
          "<b>control · controle_processamento:</b> OK/ERROR status of each stock/day in each run.",
          "<b>marts · mart_cotacoes_diarias:</b> daily return %, range % and 5- and 20-day moving averages.",
          "<b>marts · mart_resumo_mensal:</b> monthly open, close, high, low, volume and change.",
          "All tables except raw are written as Parquet."
        ] },
        { h: "Incremental Logic", p: ["Uses Spark's <code>partitionOverwriteMode = dynamic</code>: the overwrite only replaces the partitions present in the DataFrame being written."], ol: [
          "Reads the staging data from the current run.",
          "Reads the control table and takes the latest status of each stock/day.",
          "Removes everything already OK with a <code>left_anti join</code>. Only new days and days that previously FAILED remain.",
          "Applies the validation rules to what remains.",
          "Writes valid records overwriting only their partitions, invalid ones to quarantine, and the status of all of them to the control table."
        ] },
        { h: "Data Quality", p: ["The rules live in a dictionary in <code>validacao.py</code>; to create a new one, just add an entry."], ul: [
          "Empty ticker, invalid date or date in the future.",
          "Null, non-numeric or non-positive price.",
          "High lower than low; open or close outside the low–high range.",
          "Null or negative volume and duplicate records on the same day.",
          "<b>Tested:</b> in a simulated scenario, two days arrive wrong in the first run and go to quarantine; in the second, the source sends the corrected days and only those are reprocessed."
        ] },
        { h: "Main Components", ul: [
          "<b>PySpark:</b> reading, typing with a fixed schema, validation, incremental load and indicator calculation with window functions (returns, moving averages).",
          "<b>Apache Airflow:</b> DAG with one task per layer. A failed task can be rerun with <i>Clear</i> without redoing the previous ones, and rerunning the same <code>run_id</code> gives the same result.",
          "<b>Docker and Docker Compose:</b> one image with Airflow, Java 17 and PySpark; a single <code>docker compose up</code> starts everything.",
          "<b>pytest:</b> tests for validation and the incremental load (error followed by a fix), without calling the API.",
          "<b>Alpha Vantage API:</b> daily quotes for the last 100 trading sessions, with the key stored in an environment variable."
        ] }
      ]
    },
    "etl-kafka": {
      title: "Financial Streaming ETL · Kafka, PySpark Structured Streaming and Delta Lake",
      subtitle: "Central Bank, crypto exchanges and macro data in real time, from Kafka to a star schema with SCD Type 2",
      summary: "A real-time data pipeline that collects from 9 real sources (Brazilian Central Bank SGS and PTAX, Coinbase, Binance, Kraken, Blockchain.com, CoinGecko, Mempool.space, World Bank, US Treasury and FRED), publishes everything to Apache Kafka and processes it with PySpark Structured Streaming in a medallion architecture on Delta Lake. The gold layer is a star schema with 3 SCD Type 2 dimensions, 6 facts, streaming OHLCV candles and analytical marts, published to a PostgreSQL data warehouse. Exactly-once ingestion, idempotent MERGE, quarantine for invalid messages and data quality checks. Everything starts with a single <code>docker compose up</code> and runs offline in mock mode.",
      links: ["GitHub repository"],
      sections: [
        { h: "Solution Architecture", pre: "Sources (REST and WebSocket)\n  BCB SGS · PTAX · World Bank · US Treasury · FRED\n  Coinbase · Binance · Kraken · Blockchain.com · CoinGecko · Mempool\n      │\n      ▼\n5 Python producers ──► Apache Kafka (KRaft) · 9 topics\n      │                 ref.* · macro.* · cambio.* · cripto.*\n      ▼\nBRONZE   raw Kafka events (append-only, exactly-once)\n      │\n      ▼\nSILVER   typed · deduplicated (MERGE) ─┬─► _quarentena (with the reason)\n      │\n      ▼\nGOLD     SCD2 dimensions · facts · 1-min OHLCV · marts · quality\n      │\n      ▼\nPostgreSQL (dw schema) ──► BI / SQL" },
        { h: "Sources and Kafka Topics", ul: [
          "<b>Brazilian Central Bank (SGS and PTAX):</b> Selic, CDI, IPCA, IGP-M, IBC-Br and exchange rate bulletins for 7 currencies.",
          "<b>Exchanges via WebSocket:</b> real-time BTC and ETH trades on Coinbase, Binance and Kraken, and unconfirmed Bitcoin transactions on Blockchain.com.",
          "<b>REST polling:</b> prices and ranking of 8 crypto assets (CoinGecko), mempool fees (Mempool.space), GDP and inflation (World Bank), US public debt (US Treasury) and rates and FX (FRED).",
          "<b>9 topics</b> created idempotently, with key, partitions, retention and JSON contract documented.",
          "<b>Mock mode:</b> with <code>SOURCE_MODE=mock</code> the whole pipeline runs without internet."
        ] },
        { h: "Medallion Layers", ul: [
          "<b>Bronze:</b> a faithful copy of Kafka (original payload + topic, partition, offset and timestamp), partitioned by topic and date. Allows full reprocessing without depending on Kafka retention.",
          "<b>Silver:</b> typed, validated data deduplicated by natural key with an idempotent <code>MERGE</code> (latest event wins).",
          "<b>Quarantine:</b> messages that break the contract (invalid JSON, null required field) are kept with the reason. Nothing is silently dropped.",
          "<b>Gold:</b> star schema, streaming aggregates and BI-ready marts, published to PostgreSQL every minute via incremental JDBC."
        ] },
        { h: "Dimensional Model and SCD Type 2", ul: [
          "<b>SCD2 dimensions:</b> <code>dim_indicador</code>, <code>dim_moeda</code> and <code>dim_criptoativo</code>, with <code>valid_from</code>, <code>valid_to</code>, <code>is_current</code> and version. Plus <code>dim_tempo</code> (2000–2035) and <code>dim_exchange</code>.",
          "<b>6 facts:</b> economic indicator, FX quote, crypto price, crypto trade, BTC transaction and BTC mempool.",
          "<b>SCD2 with a single MERGE:</b> the <i>hash_diff</i> detects the change, closes the old version and opens the new one atomically.",
          "<b>Point-in-time lookup:</b> each fact links to the dimension version valid on the event date, using a broadcast range join.",
          "<b>Live demo:</b> editing the indicator catalog makes the producer republish the reference and Spark create a new dimension version within seconds."
        ] },
        { h: "Streaming PySpark", ul: [
          "<code>readStream.format(\"kafka\")</code> with <code>subscribePattern</code> and Delta as a streaming source between layers.",
          "<code>foreachBatch</code> + <code>DeltaTable.merge</code> for idempotent upserts.",
          "<code>withWatermark</code> + <code>window</code> + <code>min_by</code>/<code>max_by</code> for 1-minute OHLCV candles, and <code>dropDuplicatesWithinWatermark</code>.",
          "Streaming <code>percentile_approx</code> and window functions (<code>lag</code>, <code>rangeBetween</code>, <code>percent_rank</code>) in the marts.",
          "<code>pivot</code> for real interest rate and cross-exchange arbitrage; 12-month accumulated IPCA with <code>exp(sum(log1p(x)))</code>.",
          "<b>Maintenance:</b> on-demand <code>OPTIMIZE</code>, <code>VACUUM</code> and retention."
        ] },
        { h: "Marts and Data Quality", ul: [
          "<b>Marts:</b> indicator changes, real interest rate (Selic × 12-month IPCA), FX volatility, crypto arbitrage across exchanges and daily crypto summary.",
          "<b>Data quality:</b> rules run every 5 minutes, with results stored in their own table and a view of the latest run.",
          "<b>pytest tests:</b> normalizers and API parsing in the producers; SCD2, point-in-time, quarantine, idempotent MERGE and marts in Spark."
        ] },
        { h: "Main Components", ul: [
          "<b>Apache Kafka in KRaft mode:</b> broker without ZooKeeper, with Kafka UI to inspect topics and messages.",
          "<b>Standalone Spark cluster:</b> master, worker and 5 applications (bronze, macro gold, crypto gold, analytics and publisher), each with its own Spark UI.",
          "<b>Delta Lake:</b> ACID transactions, MERGE and time travel in the lakehouse.",
          "<b>PostgreSQL 16:</b> consumption data warehouse with views ready for DBeaver, Metabase or Power BI.",
          "<b>Documentation:</b> 8 documents (architecture, sources, topics, dimensional model, SCD2, PySpark, runbook and troubleshooting) and ADRs for the technical decisions."
        ] }
      ]
    },
    "bikes-lakehouse": {
      title: "Bikes Lakehouse · Bike-Share Rebalancing on Databricks",
      subtitle: "Lakeflow Declarative Pipelines, Unity Catalog, MLflow and Asset Bundles: every hour, the list of stations about to run empty or full",
      summary: "An end-to-end Databricks project with open Citi Bike (New York) data. It ingests historical trips (about 13 million rows over 3 months), the live station status (GBFS) and the weather (Open-Meteo), processes them in a medallion architecture with Lakeflow Declarative Pipelines (DLT) and governs everything in Unity Catalog. Two demand forecasting models (departures and arrivals per station and hour), tracked in MLflow and versioned in the UC Model Registry with champion/challenger, produce every hour the list of stations at risk of running empty or full, with how many bikes to move and a priority. Orchestration is 3 Lakeflow Jobs defined as code in Databricks Asset Bundles, all on serverless compute.",
      links: ["GitHub repository"],
      sections: [
        { h: "The Problem", p: ["Every bike-share system suffers from imbalance: in the morning residential stations empty out and downtown ones fill up, and in the afternoon the flow reverses. Rebalancing trucks are expensive, so the operations question is: <b>which stations should I bring bikes to or take bikes from right now, given the current state, the hour, the day and the weather in the next few hours?</b>"] },
        { h: "Solution Architecture", pre: "Sources\n  Live GBFS (station_status / information)\n  Citi Bike tripdata (monthly CSV)\n  Open-Meteo (historical + forecast)\n      │  notebooks 01–03\n      ▼\nUnity Catalog · bikes_lakehouse\n  raw.landing (Volume)\n      │  Auto Loader\n      ▼\n  Lakeflow Declarative Pipeline · bikes_medallion\n    bronze ─► silver (expectations · quarantine · SCD2) ─► gold (materialized views)\n      │\n      ▼\n  ml.station_hour_features (feature table · PK + TIMESERIES)\n      │  MLflow\n      ▼\n  UC Models departures / arrivals  @champion / @challenger\n      │  spark_udf\n      ▼\n  gold.rebalancing_recommendations\n\n  ops.pipeline_event_log ◄── pipeline quality metrics" },
        { h: "Lakeflow Jobs (Workflows)", ul: [
          "<b>bikes_backfill (manual):</b> UC setup → trips, weather and GBFS ingestion in parallel → pipeline → features → training of both models with <i>for-each</i> → scoring → quality report.",
          "<b>bikes_live_rebalancing (hourly):</b> GBFS + weather forecast → pipeline → recommendations, with a health rule for runs over 30 minutes.",
          "<b>bikes_monthly_retrain (15th of each month):</b> ingests the previous month, recomputes features and retrains. The model is only promoted if it beats the current champion.",
          "<b>Asset Bundles:</b> pipeline and jobs defined as code, with <code>dev</code> and <code>prod</code> targets and deployment via <code>databricks bundle deploy</code>."
        ] },
        { h: "Medallion Pipeline and Delta Lake", ul: [
          "<b>Bronze:</b> Auto Loader (<code>cloudFiles</code>) with incremental ingestion, schema evolution and a rescued data column.",
          "<b>Silver:</b> expectations (<code>expect</code>, <code>expect_all_or_drop</code>) with metrics in the event log and a quarantine table with the reason in <code>failed_rules</code>. Nothing is silently dropped.",
          "<b>SCD Type 2:</b> <code>dim_station</code> with AUTO CDC (<code>apply_changes</code>), keeping the history of station capacity and location changes.",
          "<b>Gold:</b> materialized views ready for the model and for an AI/BI Dashboard.",
          "<b>Delta in practice:</b> MERGE, Change Data Feed, time travel, RESTORE, constraints, shallow clone, schema evolution and liquid clustering instead of fixed partitions."
        ] },
        { h: "Demand Forecasting Model", ul: [
          "<b>Targets:</b> departures and arrivals per station per hour, one model each.",
          "<b>Features:</b> hour, day of week, weekend, weather (temperature, feels-like, humidity, rain, snow, wind, clouds, WMO code), location and the station's historical profile, computed on a window before training to avoid leakage.",
          "<b>Algorithm:</b> <code>HistGradientBoostingRegressor</code> with Poisson loss, suited to counts with many zeros.",
          "<b>Temporal validation:</b> profile | train | validation | test. Hyperparameter search uses validation, and the final evaluation uses test.",
          "<b>Baseline:</b> the historical profile itself, what you would do in a spreadsheet. Each run logs the MAE lift over it.",
          "<b>Champion/challenger:</b> the new version only gets the <code>@champion</code> alias if it beats the current champion on the same test. Rolling back is just moving the pointer."
        ] },
        { h: "Rebalancing Recommendation", p: ["Distributed scoring with <code>mlflow.pyfunc.spark_udf</code> projects each station's stock at the end of the horizon: <code>projected_bikes = bikes_now − Σ predicted departures + Σ predicted arrivals</code>."], ul: [
          "<b>RISCO_VAZIA (empty risk):</b> stations below the safety buffer.",
          "<b>RISCO_CHEIA (full risk):</b> stations with no free docks.",
          "Each recommendation includes the suggested number of bikes to bring or remove and a priority."
        ] },
        { h: "Governance with Unity Catalog", ul: [
          "<b>Catalog, schemas and Volumes:</b> files, tables, features and models governed in one place.",
          "<b>Group grants:</b> analysts only read <code>gold</code>; engineers write to bronze, silver, gold and ml.",
          "<b>Row filter and column mask:</b> a partner only sees member trips, with rounded coordinates.",
          "<b>Lineage:</b> tracing from the CSV to the recommendation via <code>system.access.table_lineage</code>.",
          "<b>Documentation and discovery:</b> tags, comments and <code>information_schema</code> in Catalog Explorer, plus Lakehouse Monitoring for feature table drift."
        ] }
      ]
    },
    "covid-python": {
      title: "Covid-19 Worldwide",
      summary: "Exploratory analysis of worldwide Covid-19 data in Python, with the full report exported to PDF.",
      links: ["PDF report"]
    },
    "mercado-financeiro": {
      title: "Finance and Financial Markets",
      summary: "A Python analysis project on finance and financial markets, with the full report exported to PDF.",
      links: ["PDF report"]
    },
    "imc-pdf": {
      title: "BMI Calculator with PDF Generator",
      summary: "A Python application that calculates BMI and automatically generates a PDF report.",
      links: ["GitHub repository"]
    },
    "kaggle-snowflake": {
      title: "Kaggle Data Ingestion into Snowflake",
      summary: "A Kaggle data ingestion pipeline orchestrated with Prefect and loaded into Snowflake.",
      links: ["GitHub repository"]
    },
    "precos-imoveis": {
      title: "Real Estate Price Analysis",
      summary: "A notebook analyzing real estate prices, built in Google Colab.",
      links: ["Open notebook in Colab"]
    },

    /* ===================== IOT ===================== */
    "radar-do-ar": {
      title: "Radar do Ar · IoT Air Quality Platform with ESP32 and an AI Agent",
      subtitle: "From sensor to Telegram: C++ ESP32, MQTT, a Python pipeline, a live map and an AI analyst that doesn't make up numbers",
      summary: "Air quality data exists, but it's scattered across different APIs, lacks context and is hard to understand for non-specialists. Radar do Ar (\"Air Radar\") brings it all together: an in-house <b>ESP32</b> and public sensors send readings, a <b>Python</b> pipeline cleans and stores everything in <b>PostgreSQL/TimescaleDB</b>, a <b>real-time dashboard</b> shows the map of São Paulo, and a <b>Gemini-powered data analyst</b> answers in plain Portuguese, with how confident the answer is and what to do. The same analyst works on <b>Telegram</b>, sends automatic alerts and generates a standardized <b>PDF report</b>.",
      links: ["Web app (live dashboard)", "PDF reports", "GitHub repository"],
      intro: ["Sample question: <i>\"Is today a good day to go running in São Paulo?\"</i> Answer: <i>\"Yes, the air is good: median PM2.5 is 12.4 µg/m³ across 38 sensors, below the WHO limit of 15. High confidence: many sensors agree. Prefer the morning.\"</i> Every number in that answer is checked against the data before it reaches the screen."],
      sections: [
        { h: "Results", ul: [
          "<b>100% accuracy</b> in the agent's evaluations (10 out of 10 questions, with real Gemini and fixed data).",
          "<b>1,114 tokens per question</b> on average, against a target of at most 2,500.",
          "<b>64 automated tests</b> passing, with no network and no API key.",
          "<b>0 unsourced numbers</b> published: anything that doesn't match the data is corrected or flagged."
        ] },
        { h: "From sensor to dashboard", ol: [
          "<b>Device:</b> ESP32 firmware in C++ (PlatformIO, DHT22 sensor), tested in the Wokwi simulator, plus a custom C++17 simulator with 4 devices and a hand-written MQTT client.",
          "<b>Messaging:</b> readings arrive over MQTT (local Mosquitto, HiveMQ Cloud with TLS in production).",
          "<b>Ingestion:</b> Python collectors for Sensor.Community, OpenAQ, INMET and Open-Meteo (50 cities in the state), scheduled with APScheduler.",
          "<b>Pipeline:</b> normalizes to UTC, drops values outside the physical range, removes duplicates, aggregates by hour and day and detects anomalies with a robust z-score and the WHO limit.",
          "<b>Database:</b> PostgreSQL 16 with TimescaleDB (hypertables and continuous aggregates) locally; on Vercel the database is Neon Postgres, which lacks the extension, so the project creates materialized views with the same names.",
          "<b>API and dashboard:</b> FastAPI with REST and WebSocket feeds a React dashboard with a live dark map, filtering by the visible map area, forecasts, comparisons and a neighborhood ranking."
        ] },
        { h: "The agent harness", p: ["An LLM on its own is expensive, unpredictable and sometimes makes up numbers. The harness is the Python layer around Gemini that solves this with code, not prompts:"], ul: [
          "<b>Guardrails:</b> rejects off-topic, overly long or prompt-injection questions before calling the model (zero cost).",
          "<b>Cache, budget and router:</b> repeated questions come from the cache; there are token limits per call and per day; only the tools that are needed are sent to the model.",
          "<b>Model chain with a circuit breaker:</b> when a model's quota runs out, the next question goes straight to the next model, without waiting.",
          "<b>Number verifier:</b> every number in the answer is looked up in the tools' data; if it doesn't match, there's one correction attempt and, if it still fails, the answer is flagged.",
          "<b>Tracer and evals:</b> each question becomes a log line with steps, tokens and timing; CI fails if accuracy drops below 95% or cost exceeds 2,500 tokens."
        ] },
        { h: "Statistical analysis", ul: [
          "Gemini never calculates: every statistic comes from Python.",
          "<b>Trend:</b> Mann-Kendall test corrected for autocorrelation and Sen's slope; STL decomposition.",
          "<b>Period comparison:</b> difference in means with a 95% confidence interval via block bootstrap.",
          "<b>Forecast:</b> AutoETS (statsforecast) with backtesting (MAE, MAPE) and a 90% band via conformal prediction."
        ] },
        { h: "Telegram, alerts and report", ul: [
          "<b>Telegram bot:</b> button menu (air now, worst neighborhood, forecast, alerts), free text and plain language; standard answers cost 0 tokens.",
          "<b>Automatic alerts:</b> a warning when the air exceeds the WHO limit or has an unusual spike.",
          "<b>PDF report:</b> a standard 10-page template with 19 charts, always the same sections in the same order and a unique code; Gemini writes only the cover's one-sentence summary, which is also verified."
        ] },
        { h: "Main Components", ul: [
          "<b>C++ / ESP32:</b> firmware, Wokwi simulator and a native simulator compiled in Docker.",
          "<b>Python:</b> ingestion, pipeline, analysis, API, agent, PDF and bot.",
          "<b>PostgreSQL + TimescaleDB:</b> time series and hourly and daily aggregates.",
          "<b>React + MapLibre + ECharts:</b> responsive dashboard with 7 screens (Dashboard, Compare, Forecast, Sensors, Alerts, Reports, Analyst).",
          "<b>Docker, GitHub Actions and Vercel:</b> one command starts everything locally; CI runs lint, tests, build and evals; Vercel publishes, at zero cost, the site, the API as a Python function and a daily collection cron, with the database on Neon Postgres."
        ] }
      ],
      images: [
        "Dashboard: live map, indicators, neighborhood ranking and the data analyst",
        "Full architecture in 8 layers, from sensor to Telegram",
        "Mobile version: dashboard, forecast and analyst",
        "Telegram bot answering in plain language, with a button menu",
        "The 10 pages of the standardized PDF report"
      ]
    },

    /* ===================== WEB APPLICATIONS ===================== */
    "biko-ai": {
      title: "Bikô Aí · Gig Platform with a Web Portal, Mobile App and AI",
      subtitle: "Connects businesses and families with people looking for gigs: a React portal, a React Native app, a FastAPI API and a Gemini-powered advisor",
      summary: "<b>Got a gig? Bikô Aí.</b> (\"bico\" is Brazilian slang for a short gig). A platform that connects businesses and families who need someone for one or a few days with people looking for gigs. It has three parts: the <b>business portal</b> (React + Vite), the <b>worker app</b> (React Native + Expo, one codebase for Android, iPhone and the browser) and a <b>Python/FastAPI API</b> with PostgreSQL that holds the business rules, payments, WhatsApp and the <b>Gemini AI</b>, which answers as a business expert using the account's own data.",
      links: ["GitHub repository"],
      intro: ["For businesses: post a job in 3 steps, negotiate with candidates, pay by Pix, card, bank slip or wire transfer, release the payment and chat with the <b>AI Advisor</b> (\"how much did I spend this month?\"). For workers: see gigs near home, negotiate the rate, check in with a photo and location, follow the money from the business's Pix to their account and show a digital ID with a QR code that changes every 5 minutes."],
      sections: [
        { h: "The three parts", ul: [
          "<b>Business portal (React + Vite):</b> dashboard with a Pix countdown, job posts with the official occupation (CBO) and a fair-price suggestion, candidates, contracts, a monthly report with CSV export, team management and public validation pages with finger signatures.",
          "<b>Worker app (React Native + Expo):</b> sign-up with CPF, selfie and ID through the camera, fingerprint or face unlock, gigs within a radius, negotiation, check-in within a 300 m geofence, trainings, kit, an emergency button and account deletion.",
          "<b>API (Python + FastAPI):</b> authentication, sign-up, jobs, proposals, contracts, payments, webhooks, the team dashboard and a worker that runs every 10 minutes."
        ] },
        { h: "AI that knows the business", p: ["Each message goes through layers, from the most certain to the most flexible:"], ol: [
          "<b>Account data:</b> \"when do I get paid?\" or \"who is working?\" are answered with real data from the database, without AI and without getting numbers wrong.",
          "<b>Fixed business knowledge:</b> questions about insurance, fees and add-ons come from the documentation.",
          "<b>Gemini expert:</b> receives the whole knowledge base and the account data, instructed never to make up values; it also classifies intent as JSON with a confidence level.",
          "<b>No question gets lost:</b> without a safe answer, the question goes to the team dashboard; a bot drafts the answer and it only enters the knowledge base after a person approves it."
        ] },
        { h: "D-1 occupations bot (CBO)", p: ["Keeps the 2,684 occupations of the Brazilian Classification of Occupations up to date every day at 03:00: a full load into a staging table, a <b>merge</b> into the official table (insert, update, deactivate and reactivate, never delete), a history of every change and classification of new occupations by rules and by Gemini. Suspicious files (under 2,000 rows) change nothing."] },
        { h: "Business rules", ul: [
          "Business days with national, movable and local holidays; Pix deadline and payout within 2 business days, never before check-out.",
          "Commission, kit discount, transportation, night, Saturday, Sunday and holiday add-ons, loyalty and reputation with Bronze to Diamond levels.",
          "Pix with a system-generated BR Code, negotiation with up to 3 counteroffers and replies over WhatsApp.",
          "The numeric examples from the documentation became automated tests."
        ] },
        { h: "Quality and deployment", ul: [
          "<b>43 automated tests</b> (rules, full flow, simulated AI and the CBO bot) plus type checking in the portal and the app.",
          "<b>Docker Compose</b> with the API, worker and PostgreSQL; GitHub Actions for tests and the daily bot.",
          "Ready for <b>Vercel</b> (portal, web app and API) and for an open-source server with HTTPS, PostGIS, MinIO, Metabase and daily backups."
        ] }
      ],
      images: [
        "Business portal: Pix deadline front and center, open jobs and who is working",
        "Contracts and payments with the AI Advisor answering from the business's data",
        "Worker app on iPhone: assistant, gigs, negotiation, digital ID and help",
        "The same app on Android, built from the same code with Expo",
        "The business portal on a phone, in one column with a bottom menu"
      ]
    },

    /* ===================== COMPUTER VISION ===================== */
    "leitor-expressoes": {
      title: "Expression Reader · In-Browser Computer Vision with Multimodal AI",
      subtitle: "Expression, gaze, gestures and objects read from the webcam in real time with MediaPipe, and any object identified by Gemini",
      summary: "An app that reads, live from the webcam, the <b>facial expression</b>, the <b>gaze direction</b>, <b>hands and gestures</b> and the <b>objects</b> in view. All the computer vision runs <b>in the browser itself</b> with <b>MediaPipe</b> (WebAssembly + GPU): the video never leaves the device. When the person shows something new, a single photo goes to <b>Gemini</b>, which identifies <b>any object</b> and returns its name, details and position as JSON. It works on desktop, tablet and phone, and there's also a desktop version in <b>Python with OpenCV</b>.",
      links: ["Web app (Open the Reader)", "GitHub repository"],
      intro: ["Just click <b>Turn on camera</b>: within seconds the panel shows the expression, where the head and eyes are pointing, how often the person blinks, hand gestures and the objects in view. Hold a mug, a key or a book still in front of the camera and the AI tells you what it is."],
      sections: [
        { h: "What it reads", ul: [
          "<b>Expression:</b> 52 <i>blendshapes</i> (facial muscles) compared against the person's own neutral face and smoothed over time.",
          "<b>Gaze:</b> head yaw, pitch and roll in degrees and iris position, measured separately.",
          "<b>Hands and gestures:</b> 21 points per hand; gestures come from rules based on distances between fingers.",
          "<b>Objects:</b> 80 common categories marked live, plus any other object identified by Gemini.",
          "<b>Attention:</b> blinks per minute, closed-eyes alert, attention percentage, multiple faces, a chart and an event log."
        ] },
        { h: "How gaze direction is calculated", ol: [
          "<b>Measure:</b> yaw is the nose position between the sides of the face; pitch, between forehead and chin; eyes, the iris position inside the eye (points from the 478-point Face Mesh).",
          "<b>Compare with calibration:</b> each measurement minus the average of the neutral face, so it works with the camera at any angle. An animated ring around the face guides calibration.",
          "<b>Decide and stabilize:</b> past the threshold it becomes left, right, up or down; the value must hold for 450 ms before it's announced, so it doesn't flicker between directions."
        ] },
        { h: "Architecture", ul: [
          "<b>On the device:</b> webcam → MediaPipe (face, hands, objects) → analysis (expression, gaze, gestures) → screen, panel and voice. The canvas is drawn mirrored and the panel updates 10 times per second.",
          "<b>In the cloud, only when needed:</b> if the image is still and the scene changed, a 640 px photo goes to a Vercel serverless function, which calls Gemini Flash-Lite and returns, as JSON, the name, details and bounding box of each object.",
          "<b>Python version:</b> the same logic in an OpenCV window, with MediaPipe on the CPU, voice via pyttsx3 and .mp4 recording."
        ] },
        { h: "AI cost under control", ul: [
          "About <b>800 tokens per analysis</b>, with each call's usage logged on the server.",
          "Cheapest model first (Flash-Lite) with automatic fallback, minimal reasoning and answers capped at 600 tokens.",
          "Photo downscaled to 640 px at 80% JPEG; automatic identification limited to 4 per minute and 8 analyses per minute per visitor."
        ] },
        { h: "Privacy and security", ul: [
          "The <b>video is processed on the device</b> and never stored; only one photo goes to the AI, when the person shows something or asks for an analysis.",
          "The Gemini key stays on the server only; the function validates image size, allowed origin and a per-IP limit.",
          "The AI is instructed not to identify the person or infer sensitive attributes."
        ] },
        { h: "Main Components", ul: [
          "<b>public/app.js:</b> computer vision, drawing, voice, recording (.webm and .png) and AI calls.",
          "<b>public/hero.js:</b> the 3D gyroscope on the opening screen, in Three.js.",
          "<b>api/analyze.js:</b> serverless function that validates, rate-limits and calls Gemini.",
          "<b>python/visao.py:</b> desktop version with OpenCV, MediaPipe and Gemini."
        ] }
      ],
      images: [
        "Opening screen on desktop, with the 3D gyroscope and the readings panel",
        "Mobile version, with buttons in a grid",
        "Features: expression, gaze, hands, objects, calibration, voice, recording and responsive layout",
        "How gaze direction is calculated from face and iris landmarks"
      ]
    },

    /* ===================== LOOKER STUDIO ===================== */
    "performance-comercial": {
      title: "Sales Performance",
      summary: "Executive sales performance dashboard in Looker Studio: revenue, number of sales, average ticket, weight shipped and customer coverage, with historical trends, a geographic view and filters by year, month, category, product line and state.",
      links: ["Open in Looker Studio"],
      sections: [
        { h: "Key Indicators (KPIs)", ul: [
          "<b>Revenue:</b> Total sales in monetary value.",
          "<b>Number of Sales:</b> Total volume of transactions.",
          "<b>Average Ticket:</b> Average value per sale, helping assess consumer behavior.",
          "<b>Total Weight:</b> Physical quantity moved in kilograms, useful for logistics and supply.",
          "<b>Coverage:</b> Total number of points of sale or customers served."
        ] },
        { h: "Indicators Over Time", ul: ["A column chart shows how revenue has evolved over the years.", "Helps identify seasonality and periods of growth or decline.", "Ideal for historical analysis and year-over-year comparisons."] },
        { h: "Sales Distribution", ul: [
          "<b>% Sales by Line:</b> A pie chart splitting total sales by product line (such as Biscuits, Food, etc.).",
          "Shows which lines account for the largest share of total sales.",
          "Helps focus sales efforts and make portfolio decisions.",
          "<b>Sales by Product Group:</b> A bar chart with the best-selling product groups.",
          "Shows the main revenue drivers within each line.",
          "Supports marketing, assortment and pricing decisions."
        ] },
        { h: "Performance by Manager", ul: ["A comparison table with each manager's main indicators.", "Includes revenue, number of sales, average ticket and coverage.", "Makes it easier to track sales targets and assess team performance."] },
        { h: "Geographic Coverage", ul: ["An interactive map with the geographic distribution of sales.", "Allows analysis by region, supporting strategic and tactical decisions.", "Important to identify areas with higher or lower market penetration."] }
      ]
    },

    /* ===================== SQL ===================== */
    "sql-ecommerce": {
      title: "Analysis and Classification of E-commerce Companies",
      subtitle: "Focused on platform specialization",
      summary: "Analytical BigQuery query that classifies e-commerce development companies by their main platform (Shopify, Magento, WooCommerce and others), measures how many platforms each one works with and crosses that with company size and location. It uses CTEs, window functions and arrays to build rankings by platform.",
      links: ["Dataset on Kaggle"],
      code: "Query (BigQuery)",
      images: ["Sample of the output data"],
      sections: [
        { h: "Analysis Goal", p: ["The query was built to answer questions such as:"], ul: [
          "What is each company's main focus in terms of e-commerce platform?",
          "On how many e-commerce platforms is a company actively working?",
          "How do e-commerce focus and minimum project size vary across company sizes?",
          "What are the focus and diversity statistics by state/country?",
          "Which are the top companies for each main e-commerce platform, based on focus and project size?"
        ] }
      ]
    },
    "sql-risco-cartoes": {
      title: "Risk Analysis and Monitoring of Credit Card Transactions",
      subtitle: "Focused on detecting behavior patterns after risk exposure",
      summary: "This project is an advanced SQL analysis focused on detecting and tracking risky behavior among customers exposed to fraud factors. By integrating financial transaction data, customer records and the attributes of the credit cards used, we look for suspicious patterns, calculate risk indicators and analyze whether cards keep being used after fraud is detected.",
      code: "Query (BigQuery)",
      images: ["Sample of the output data"],
      intro: ["The analysis also includes a cohort approach, showing how customers behave in the months after the first sign of risk (such as using a card exposed on the dark web)."],
      sections: [
        { h: "Analysis Goal", p: ["The analysis was built to answer questions such as:"], ul: [
          "Which customers had cards linked to the dark web and kept using them after the risk?",
          "What transaction patterns are associated with risk (high amounts, no chip, suspicious MCCs)?",
          "What is the average card usage time after the first sign of risk?",
          "What percentage of transactions exceed 80% of the credit limit?",
          "How does transaction volume behave in different regions or states after the risk?",
          "Is there a correlation between low credit and high-value transactions?",
          "Which MCCs are most common in transactions by highly indebted customers?"
        ] }
      ]
    },

    /* ===================== DBT ===================== */
    "soc-flow": {
      title: "SOC Flow · E-commerce Sort Center with dbt, 26 KPIs, an AI Agent and an MCP Server",
      summary: "A full simulation of an e-commerce sort center (SOC), from the truck docking at the yard to the parcel delivered at the last mile hub. The project delivers the operation's <b>26-KPI scorecard</b> across seven pillars, modeled in <b>dbt</b> with tests and contracts, <b>automated alerts</b> for backlog and SLA, an <b>operations app</b> with an AI agent, an <b>executive dashboard</b> and an <b>MCP server</b> that exposes the validated metrics to any AI client, with no free-form SQL.",
      links: ["GitHub repository"],
      intro: ["I work in a sort center and wanted a project that shows the real day-to-day of the operation: small parcels going through the sorter, fridges going to the bulk line, crushed boxes stopping at the exception area, trucks leaving half empty and the night shift handling the line-haul peak with half the team. No data comes from a real company. Everything is produced by a simulator with rules and rates calibrated to behave like a real operation."],
      sections: [
        { h: "Architecture", ul: [
          "<b>Python simulator:</b> generates trucks, parcels, scans, damages, trips, headcount and safety rituals into an operational SQLite database.",
          "<b>dbt + DuckDB:</b> staging, intermediate and marts reading from SQLite, with 79 of 79 tests and contracts passing. <code>profiles.yml</code> already includes a BigQuery target.",
          "<b>Publish only on green tests:</b> a hook at the end of <code>dbt build</code> copies the marts back to the database only if no test failed. Dashboard, alerts and agent read only the <code>mart_*</code> tables; if something breaks, they keep showing the last good version.",
          "<b>Orchestration:</b> GitHub Actions runs CI on every push and the pipeline every hour."
        ] },
        { h: "The 26 KPIs", p: ["The operation's scorecard across seven pillars: people, productivity, yard and line haul, windows and backlog, fleet, quality and safety. Definitions that change the result are explicit in the code: the operational day starts at 6 a.m., shifts run T1 to T3, CPT on Time per shift is measured by receiving cohort, and only closed days enter the scorecard. The KPI catalog is a dbt seed and generates the documentation automatically."] },
        { h: "AI applied to the operation", ul: [
          "<b>Damage classification:</b> the operator describes the problem in free text and the system decides the stage, damage type, accountability and parcel destination. Regex rules cross-check, Gemini answers three times and the majority vote wins, every cited piece of evidence must exist in the description, and the policy corrects forbidden combinations. A case only closes automatically with confidence of at least 0.85; otherwise it goes to human review.",
          "<b>Operations agent:</b> answers and takes actions through tools, never SQL. The harness limits steps and tokens, validates arguments, separates reads from writes (in assisted mode it only proposes), has a write budget and checks that every number in the answer came from a tool. Everything is audited.",
          "<b>Autopilot:</b> every 15 minutes it classifies new cases, fires the alerts and summarizes the shift.",
          "<b>MCP server:</b> ten read-only tools over the published marts (scorecard, KPI series, shift comparison, routes, sellers, backlog, AI accuracy and data freshness), with a read-only connection and arguments validated against closed lists."
        ] },
        { h: "Quality and evaluation", ul: [
          "72 Python tests, 27 Node app tests and 79 dbt tests and contracts.",
          "An eval with a hand-written answer key measures damage classification. Rules only: 99.8% accountability accuracy on 400 simulated cases and 92.9% on 28 hand-written cases, where the model is expected to make the difference.",
          "Size, shift and CPT rules exist in both Python and JavaScript, and both sides run the same test cases so they never diverge."
        ] },
        { h: "Engineering decisions", ul: [
          "<b>SQLite + DuckDB instead of a warehouse:</b> runs on any machine without a cloud account, with the BigQuery target ready.",
          "<b>Dashboard calibrated against reality:</b> the first version was almost all red. The investigation found two bugs (partial days counted as closed and the bulk line with capacity below demand), not a bad operation.",
          "<b>The generator never erases what came from the app:</b> AI-classified cases and safety checklists logged by a lead are preserved."
        ] }
      ],
      images: [
        "Operations view: where the parcels are now, queues per conveyor and routes running empty",
        "Operations view in light theme",
        "26-KPI scorecard: target, value of the day, status and the last 14 days",
        "Shifts and people: T1, T2 and T3 compared, fixed team attendance and day workers"
      ]
    },
    "dbt-finance-planning": {
      title: "FP&A with dbt · P&L, Aging and Budget vs Actual with Contracts, Semantic Layer and Write-Audit-Publish",
      summary: "End-to-end financial planning (FP&A) for a fictional distributor, Aurora Distribuidora S.A. The project delivers a <b>management P&L</b>, <b>receivables aging</b> and <b>budget vs actual</b>, with data contracts, a MetricFlow semantic layer, Great Expectations and a production release only after audit (Write-Audit-Publish), all orchestrated in Airflow 3 with Cosmos.",
      links: ["GitHub repository"],
      intro: ["The numbers in a financial close have to reconcile. The project treats every step as a contract: data lands in an audit database, goes through dbt tests and Great Expectations suites, and only then is published to production in a single transaction. If anything critical fails, production keeps the previous version."],
      sections: [
        { h: "Data products", ul: [
          "<b>Management P&L:</b> revenue, COGS, expenses, EBITDA and margins by month, cost center and account (<code>fct_dre_gerencial</code>, <code>rpt_dre_gerencial</code>).",
          "<b>Receivables aging:</b> overdue buckets, delinquency, required loan-loss provision, DSO and CEI (<code>fct_aging_carteira</code>, <code>rpt_aging_resumo</code>, <code>rpt_indicadores_cobranca</code>).",
          "<b>Budget vs actual:</b> budget, forecasts and actuals side by side, with forecast accuracy measured by WAPE and bias (<code>fct_orcado_vs_realizado</code>, <code>fct_acuracia_forecast</code>, <code>rpt_acuracia_forecast</code>)."
        ] },
        { h: "Practices applied", ul: [
          "<b>Data contracts:</b> <code>contract.enforced</code> on the marts and ODCS v3 contracts checked against the dbt manifest.",
          "<b>Semantic layer (MetricFlow):</b> 6 semantic models, 26 metrics (including YTD, YoY and semi-additive) and 4 saved queries exported to CSV.",
          "<b>Great Expectations (GX Core 1.x):</b> 5 YAML suites with 31 expectations, each with critical or warning severity.",
          "<b>Write-Audit-Publish:</b> writes to <code>fpa_audit.duckdb</code>, audits, fingerprints the tables and publishes atomically to <code>fpa_prod.duckdb</code> through the <code>wap_publicar</code> macro.",
          "<b>History:</b> SCD Type 2 snapshot of customer credit ratings."
        ] },
        { h: "Synthetic data that tells a story", p: ["The data comes from a scenario layer (deterministic by default, or written by Google Gemini with <code>--gemini</code>) and a deterministic engine, so reconciliations always close: ledger, chart of accounts, cost centers, customers, invoices, receipts, budget versions and PTAX exchange rates."] },
        { h: "What to look for in the results", ul: [
          "<b>2024 and 2025:</b> growth of about 1.2% per month and an EBITDA margin between 7% and 8%.",
          "<b>From April 2026:</b> sales drop 8% and COGS comes under pressure. 2026 EBITDA falls, budget attainment worsens and the March 2026 forecast has the largest WAPE and bias.",
          "<b>Collections from March 2026:</b> customers rated C, D or unrated start paying later. Delinquency, required provision and DSO rise; CEI falls.",
          "<b>Quality:</b> Great Expectations passes with warnings (revenue attainment outside 85% to 115% and CEI below 50%) without blocking the release."
        ] },
        { h: "Orchestration and CI", ul: [
          "<b>Airflow 3 + Astronomer Cosmos:</b> one task per dbt node, from extraction to the production release.",
          "<b>Assets:</b> the release triggers the <code>fpa_relatorios_semanticos</code> DAG, which runs the MetricFlow saved queries and writes the CSVs.",
          "<b>Docker Compose</b> to start the environment and <code>make wap</code> to run the full flow locally.",
          "<b>GitHub Actions:</b> every pull request runs the full Write-Audit-Publish."
        ] },
        { h: "By the numbers", ul: [
          "9 sources, 30 models (10 staging, 4 intermediate, 12 marts and 4 reports), 4 seeds and 1 snapshot.",
          "11 model contracts, 105 data tests, 4 unit tests and 3 ODCS contracts.",
          "About 57 thousand ledger rows and 31 thousand aging rows, plus 3 documented exposures."
        ] }
      ],
      images: [
        "Architecture: sources, audit database, quality gate and production release",
        "dbt project lineage (generated from manifest.json): 43 nodes and 55 dependencies",
        "Airflow DAG with Cosmos and the Asset-triggered reports DAG"
      ]
    },
    "educacao-dbt": {
      title: "Education · ETL Pipeline with Python + dbt in Docker",
      summary: "This project implements a complete ETL pipeline for INEP/IBGE education data using Python, dbt and PostgreSQL, all orchestrated in Docker containers. The goal is to extract, organize and serve data in structured layers (Bronze → Silver → Gold), optimizing analysis and visualization in BI tools such as Power BI or Looker Studio.",
      links: ["GitHub repository"],
      sections: [
        { h: "Project Goals", ul: ["Centralize and version the extraction of public education data.", "Organize data in a modern layered architecture for efficient analysis.", "Ensure reproducibility and easy deployment in any environment.", "Automate data typing and transformation with dbt.", "Build a reliable foundation for indicators and analytical dashboards."] },
        { h: "Solution Architecture", pre: "INEP/IBGE API\n      │\n      ▼\nPython Extractor (Pipeline)\n      │\n      ├── dbt seed → Bronze (raw data in CSV)\n      └── dbt run  → Silver (cleaned data) / Gold (analytical data)" },
        { h: "Main Components", ul: [
          "<b>Python pipeline:</b> Consumes the API, generates CSV files and starts the dbt process.",
          "<b>dbt-cli:</b> Materializes the layers and runs tests and transformations.",
          "<b>PostgreSQL 17:</b> Target database, exposed on localhost:5433 for consumption.",
          "<b>Docker Compose:</b> Orchestrates the services, ensuring isolation and standardization."
        ] },
        { h: "Key Deliverables", ul: ["Docker environment configured with Postgres, dbt and the Python pipeline.", "Separate schemas (public_raw, public_silver, public_gold).", "Reproducible, documented pipeline.", "Automated extraction, transformation and loading (ETL).", "Data ready for direct integration with BI tools.", "Documentation for installation, execution and contribution."] },
        { h: "Technologies Used", ul: ["<b>Python 3.11</b> → Data extraction and seed generation.", "<b>dbt-core 1.7</b> → Transformations, materializations and tests.", "<b>PostgreSQL 17</b> → Structured data storage.", "<b>Docker/Docker Compose</b> → Service orchestration.", "<b>Pandas / Requests / PyYAML</b> → Data handling and integration."] }
      ]
    },
    "museus-brasil": {
      title: "Museums of Brazil · ETL with dbt and DuckDB, Python Dashboard, AI Agents and GoodData",
      summary: "Where Brazil has museums, where it doesn't, and how they are organized. A complete Analytics Engineering pipeline: partitioned lake → dbt with Write-Audit-Publish and quarantine → Python dashboard → AI agent → GoodData. It uses real data from the National Museum Registry (Ibram) crossed with the 2022 Census.",
      links: ["Published dashboard", "GitHub repository", "GoodData dashboard (PDF)"],
      intro: ["The project starts from a question: how many Brazilians live far from any museum, and how are the existing museums organized? The answer: <b>3,775 active museums</b>, but in only <b>25% of municipalities</b>. <b>64 million people (31.5%)</b> live in a city with no museum; in Maranhão, 71%."],
      sections: [
        { h: "In one minute", ul: [
          "<b>The data:</b> 4,159 museums and 536 Memory Points from Ibram (public API), 5,571 municipalities and the population from the 2022 Census (IBGE).",
          "<b>Indicators:</b> 3,775 active museums · 1.86 per 100k inhabitants · 25% of municipalities have a museum · 31.5% of the population has no museum in their city · 24% have a museum plan · 50% have no accessibility features.",
          "<b>What's here:</b> a complete Analytics Engineering pipeline, with data quality checks that block what's wrong, a dashboard, an agent that answers in Portuguese and the same model in GoodData.",
          "<b>Tests:</b> 112 dbt tests, 3 unit tests and 69 pytest tests; the agent got 8 out of 8 questions right in the evaluation."
        ] },
        { h: "The dashboard", ul: [
          "<b>Pages:</b> Overview, Territory (coverage by municipality size, largest cities without a museum and the 3,659 museums with coordinates), Management (museum plan, bylaws and collection policy by administrative type), Accessibility and Quality (health of each collection run, pipeline steps and every test).",
          "<b>Filters:</b> region and state in the URL (<code>/?regiao=NE</code>). Clicking a state on the map filters the whole dashboard.",
          "<b>Ctrl + K:</b> command palette to type a state, a page or a question in Portuguese.",
          "<b>AI in context:</b> every chart has <i>Ask about this</i>; the assistant opens alongside already knowing which chart and which slice you're looking at.",
          "<b>Purposeful motion:</b> blocks enter in sequence, numbers count up and bars grow. Everything turns off with <code>prefers-reduced-motion</code>.",
          "<b>Accessible:</b> colorblind-safe palette, a table with the same numbers for every chart and keyboard navigation.",
          "<b>Stateless server:</b> FastAPI builds the Plotly figures and the browser only draws them."
        ] },
        { h: "How it works", ol: [
          "<b>Collection (ingestao/):</b> downloads the Ibram (Tainacan) and IBGE APIs with retries and parallel pagination; writes one file per day with a manifest (count and hash).",
          "<b>Transformation (dbt/):</b> 35 models in 3 layers: star schema, incremental SCD2, One Big Table with STRUCT/ARRAY and a semantic layer.",
          "<b>Quality (dbt/macros/):</b> validates each collection run, runs 112 tests and only publishes what passed (Write-Audit-Publish).",
          "<b>Orchestration (orquestracao/):</b> one command runs everything and reports whether it published, blocked or quarantined a bad collection run.",
          "<b>Consumption (painel/, agente/, gooddata/):</b> the dashboard, the AI assistant and GoodData read the same published layer, with the same metrics."
        ] },
        { h: "Modeling", ul: [
          "<b>fct_museus_diario:</b> one record per museum per day, incremental by partition (only new days are reprocessed: <code>delete+insert</code> in DuckDB, partitioned and clustered <code>insert_overwrite</code> in BigQuery).",
          "<b>dim_museu:</b> incremental history of each museum (SCD2), comparing new days with the roughly 4,000 open versions without rereading the history.",
          "<b>bridge_museu_tipologia:</b> museum × collection type, with <code>weight = 1/n</code> so each museum counts only once.",
          "<b>obt_museus:</b> One Big Table, one museum per row, with nested groups in STRUCT and lists in ARRAY; it's the agent's preferred table.",
          "<b>agg_*:</b> ready-made indicators by country, state and municipality, with ratios calculated only once (nobody averages a ratio).",
          "<b>Dimensions:</b> date, museum, municipality, state, administrative level, museum type, theme and collection type."
        ] },
        { h: "Quality and quarantine", p: ["If tomorrow's collection run comes in broken, the dashboard stays correct. Each collected day is validated before it goes in: does it match the manifest? Is the volume within range? Are required fields filled in? Are there duplicates?"], ul: [
          "<b>Broken collection</b> (half the museums, empty fields): the day goes to quarantine with the reason spelled out. The marts stay on the previous day and publishing goes ahead normally.",
          "<b>Broken business rule</b> (index weights adding up to 101): the circuit breaker blocks the whole publication and the dashboard stays on the last approved version.",
          "<b>All good:</b> publish. All 22 marts switch together, in one transaction.",
          "<b>Actually tested:</b> a simulated collection with half the museums and 14% without a state went to quarantine with the reason <i>\"volume 2079 out of range (baseline 4159); required fields empty (no state 14.4%)\"</i>, and the dashboard kept showing 3,775 active museums. CI repeats this scenario on every PR."
        ] },
        { h: "AI agent", p: ["Ask in Portuguese and the answer arrives live: each step shows up as it happens (<i>Querying…</i>, <i>Drawing…</i>), a chart is drawn in the conversation when it makes sense, the text cites its source and shows the SQL that ran, and the answer ends with three clickable follow-up questions. Measured accuracy: 8 out of 8 questions with the right number, averaging 1.5 steps."], ul: [
          "<b>Example memory:</b> 17 questions with verified SQL. The 3 most similar ones go into the context of each question, with the pitfall noted. CI runs every SQL.",
          "<b>Learns from use:</b> 👍/👎 on each answer; approved answers become new examples, via PR.",
          "<b>Knows what you see:</b> the dashboard filter (state, region) goes in as context.",
          "<b>Safe:</b> read-only. The SQL is validated through its syntax tree (SELECT only, published layer only) and the connection has no file or network access.",
          "<b>Resilient:</b> if a Gemini model is out of quota or slow, the agent switches to the next one on its own."
        ] },
        { h: "GoodData", p: ["The same model published on <b>GoodData Cloud</b>, built as code:"], ul: [
          "Data stored in GoodData's own storage (no external database).",
          "Logical model with Municipality and Museum linked.",
          "11 MAQL metrics.",
          "Dashboard with 10 visualizations in 4 sections and region and state filters.",
          "<b>The numbers match the dashboard:</b> 3,775 active, 4,159 registered, 25.1% of municipalities with a museum and 31.5% of the population without one.",
          "📄 <a href=\"https://github.com/Pantercode/DBT_Agente_Goodata/blob/main/docs/gooddata-dashboard.pdf\" target=\"_blank\" rel=\"noopener\">Download the dashboard as PDF</a>"
        ] }
      ]
    },

    "censo-escolar": {
      title: "School Census · ETL + Dashboard with Generative AI",
      summary: "<b>Age · Education level · Location</b> of students enrolled in Brazil, from INEP's raw data to a free public dashboard. A complete data pipeline on the <b>Basic Education School Census (INEP)</b>, with PySpark, dbt and Supabase (PostgreSQL), ending in a <b>free public dashboard</b> that can be embedded via <code>&lt;iframe&gt;</code>, with a <b>generative AI</b> chat (Google Gemini) to ask questions about the data in Portuguese. 🌐 <a href=\"https://censo-escolar-dashboard.onrender.com/\" target=\"_blank\" rel=\"noopener\">Open the web app</a>",
      links: ["Web app (Dashboard)", "GitHub repository"],
      intro: ["The goal is to extract, organize and serve the data in structured layers (Landing → Bronze → Gold → Diamond), ready for analysis and visualization, without relying on paid BI tools such as Power BI or Looker Studio."],
      sections: [
        { h: "Project Goals", ul: [
          "Centralize and version the extraction of INEP's public education microdata.",
          "Organize the data in the layers of a modern (medallion) architecture for efficient analysis.",
          "Process large data volumes locally with PySpark (about 217,000 schools per year) and send only aggregated data to the cloud.",
          "Automate data modeling and quality tests with dbt.",
          "Ensure reproducibility, with numbered scripts, infrastructure as code and automated deployment.",
          "Build a reliable foundation for indicators by age, school stage, location (urban/rural) and network (public/private).",
          "Democratize access: an open dashboard, no login, that can be embedded in any website and includes a natural-language AI chat."
        ] },
        { h: "Solution Architecture", ol: [
          "<b>Source:</b> official School Census microdata published by INEP.",
          "<b>Landing:</b> files are downloaded and stored exactly as they came.",
          "<b>Bronze:</b> PySpark converts the CSV files to Parquet, with data types and accents fixed.",
          "<b>Gold:</b> PySpark sums enrollments by year, state, municipality and school network.",
          "<b>Load:</b> the aggregated data is sent to the cloud PostgreSQL database (Supabase).",
          "<b>Diamond:</b> dbt transforms and tests the data, creating a ready-made table for each chart.",
          "<b>Dashboard:</b> the Plotly Dash dashboard, published on Render, shows the indicators and uses Google Gemini to generate automatic analyses and answer questions."
        ] },
        { h: "Main Components", ul: [
          "<b>PySpark pipeline:</b> downloads INEP's microdata, converts and organizes the files and aggregates enrollments by municipality and school network.",
          "<b>dbt:</b> materializes the data layers in the database and runs automated quality tests.",
          "<b>Supabase (PostgreSQL):</b> free cloud database holding the final tables used by the dashboard.",
          "<b>Plotly Dash:</b> public dashboard with indicators, interactive charts (clicking a state filters the whole dashboard), accessible tables and chat.",
          "<b>Google Gemini:</b> writes an automatic reading of each chart and turns questions in Portuguese into safe, read-only database queries.",
          "<b>Docker and Render:</b> package and publish the dashboard for free, updating automatically with every new version of the code."
        ] }
      ]
    },

    "gharchive-beam": {
      title: "GH Archive · Medallion Pipeline with Apache Beam, PySpark and DuckDB",
      summary: "A data pipeline on GitHub's public events (<a href=\"https://www.gharchive.org/\" target=\"_blank\" rel=\"noopener\">GH Archive</a>) in a medallion architecture up to the <b>diamond</b> layer. Bronze uses <b>Apache Beam</b>, silver uses <b>PySpark</b>, and gold and diamond run on <b>DuckDB</b> with procedures, <b>SCD Type 2</b> dimensions and quality gates. Orchestration is done by <b>Airflow 3</b>, infrastructure is provisioned with <b>Terraform</b> and a <b>CI/CD</b> pipeline, and a <b>RAG</b> assistant (Gemini) answers questions about the data and the project itself.",
      links: ["GitHub repository"],
      intro: ["Flow: data.gharchive.org → landing (requests, SHA-256) → bronze (Apache Beam, dead-letter) → silver (PySpark, 5 typed tables) → gold (DuckDB, star schema + SCD2, procedures) → diamond (DuckDB, KPIs and rankings) → RAG assistant (Gemini, text-to-SQL + cited documentation)."],
      sections: [
        { h: "Load result (Jan 15, 2024, 3 pm to 5 pm UTC)", ul: [
          "<b>785,389 events</b> reconciled from bronze to diamond, with 0 rejected rows and 0 keys on the unknown member.",
          "About 260k events, 60k actors and 80k repositories per hour; PR merge rate between 75% and 78%.",
          "<b>SCD2 with real history:</b> 3,348 repositories and 8 actors gained more than one version in 3 hours (renames, language changes, discovered metadata).",
          "Top 3 of the day by engagement: <code>DataTalksClub/data-engineering-zoomcamp</code>, <code>maybe-finance/maybe</code> and <code>vanna-ai/vanna</code>.",
          "Every quality gate passed in all 3 hours."
        ] },
        { h: "Layers", ol: [
          "<b>Landing (requests):</b> the hour's <code>.json.gz</code> file with a manifest of bytes and SHA-256; atomic download with retries.",
          "<b>Bronze (Apache Beam):</b> raw Parquet, one row per valid event; invalid ones go to a JSONL dead-letter with the reason.",
          "<b>Silver (PySpark):</b> <code>events</code>, <code>push_commits</code>, <code>pull_requests</code>, <code>issues</code> and <code>repo_metadata</code>, with explicit schema, deduplication and pseudonymized e-mail.",
          "<b>Gold (DuckDB):</b> star schema with <code>dim_actor</code> and <code>dim_repo</code> (SCD2), <code>dim_date</code>, <code>dim_event_type</code> and fact tables for events, pushes and pull requests.",
          "<b>Diamond (DuckDB):</b> hourly platform KPIs, daily repository scorecard, language trends and contributor profiles."
        ] },
        { h: "Engineering highlights", ul: [
          "<b>Procedures in DuckDB:</b> DuckDB has no stored procedures, so each one is a versioned <code>.sql</code> file run inside a transaction, with parameters via <code>SET VARIABLE</code> and metrics logged to <code>etl.procedure_run</code>.",
          "<b>SCD2 independent of load order:</b> an hour that failed can be loaded after the following ones; versions slot into the middle of the history, existing keys are preserved and affected facts are re-pointed. A script proves on real data that the result is identical to an in-order load.",
          "<b>Failure protection:</b> an incomplete load never replaces the published one, gold is protected by a gate before receiving silver, and only missing hours are reprocessed (<code>gaps</code> and <code>backfill</code> commands and a dedicated DAG)."
        ] },
        { h: "RAG assistant", ul: [
          "<b>Hybrid retrieval:</b> BM25 and Gemini embeddings, fused with Reciprocal Rank Fusion and reranked by the model itself.",
          "<b>Numbers never come from the model's memory:</b> data questions become SQL, run on a read-only connection, with single-<code>SELECT</code> validation, row limit, timeout and up to 2 self-corrections.",
          "<b>Corpus:</b> documentation, SQL, Python code, DAGs, Terraform, CI/CD and a catalog with real statistics for each table.",
          "<b>Validation:</b> 100% accuracy on 23 questions (13/13 on data and 10/10 on the project), with an 80% minimum required as a deployment gate; median latency of 5.2 s.",
          "Streamlit interface with the chat at the top and visual documentation of each step below."
        ] },
        { h: "Orchestration, infrastructure and CI/CD", ul: [
          "<b>Airflow 3:</b> hourly DAG from download to the diamond procedures, with quality gates per layer and a failure task that fires if any step breaks.",
          "<b>Terraform on GCP:</b> one bucket per layer with retention, Secret Manager, Artifact Registry and service accounts with Workload Identity Federation, with no keys stored in the repository.",
          "<b>GitHub Actions:</b> CI with ruff, 29 tests (including SCD2 in DuckDB), image build and an end-to-end pipeline on a sample; CD with <code>terraform apply</code>, image push and the 80% RAG gate."
        ] }
      ]
    },

    "raiz-rag": {
      title: "RAIZ · RAG and AI Agent Against the Root Causes of Crime in Rio",
      subtitle: "Territorial intelligence with real ISP-RJ data, hybrid RAG and an LLM agent",
      summary: "RAIZ is a dashboard for public policy makers in Rio de Janeiro. It uses official crime data from the Institute of Public Security (ISP-RJ) to answer a question that policing alone can't: where, and with whom, does social prevention avoid the most crime per real invested? Everything can be asked in Portuguese to an AI agent and sent by e-mail as a personalized PDF report.",
      links: ["Open RAIZ", "GitHub repository"],
      intro: ["Most people imprisoned in Rio are young, early in life, out of school and low-income, and most crimes are against property. Even so, the State's response usually comes only after the crime. ISP-RJ publishes, month by month and by police station, what happens in each territory, but these numbers rarely reach those in charge of education, social assistance, labor, health and urban planning in a usable form. RAIZ bridges that gap: it turns the ISP database into diagnoses by neighborhood and community and recommends concrete actions, with cost, target audience and a way to measure results."],
      sections: [
        { h: "What it answers", ul: [
          "<b>Which crime dominates each neighborhood and community</b>, and which are above the city average.",
          "<b>Who is entering crime in each place:</b> age, education, work and income.",
          "<b>Which social program fits each profile:</b> protective income for families of teenagers, full-time school, first job, exit from drug trafficking, groups for domestic violence offenders, among others.",
          "<b>With a budget of X, what to fund first</b>, how many repeat offenses it prevents and how much prison cost it avoids.",
          "<b>A final recommendation</b> for the selected slice: where to act, for whom, what to do, how much it costs, how to measure it and a 90-day plan."
        ] },
        { h: "Hybrid RAG (runs locally, no embedding costs)", ol: [
          "<b>Query understanding:</b> detects the neighborhoods, communities, crimes, age groups and zones mentioned, tolerant of accents and capitalization, and turns them into filters.",
          "<b>Three searches in parallel:</b> by words (TF-IDF, BM25-like behavior), by word fragments (handles typos like \"trafco\") and semantic (LSA, which brings synonyms like \"assalto\" and \"roubo\" closer).",
          "<b>Result fusion</b> with Reciprocal Rank Fusion (RRF), boosting the entities found.",
          "<b>MMR diversification</b>, to avoid returning several identical records.",
          "<b>Evidence trail:</b> each result comes back with its type, score and which search it came from, and the dashboard shows this to the user."
        ] },
        { h: "AI agent", ul: [
          "<b>LLM with tools:</b> Google Gemini calls Python functions to fetch context from the RAG, calculate statistics, build neighborhood rankings, look up records and bring the real data for each territory.",
          "<b>Resilient:</b> if a model is out of quota or overloaded, it automatically switches to the next one on the list.",
          "<b>Report:</b> generates a personalized PDF with charts and e-mails it to the manager in charge."
        ] },
        { h: "AI quality (measured)", ul: [
          "<b>Information retrieval (RAG): 81/100</b> on 323 questions with an answer key, including typos and synonyms.",
          "<b>Agent answers: 10 out of 10</b> on questions with a known answer.",
          "The scores are shown on the dashboard itself."
        ] },
        { h: "Principles and limits", ul: [
          "<b>Prevention, not punishment:</b> the goal is to fund what takes people off the path to crime before prison.",
          "<b>Real data by territory, no real people:</b> neighborhood figures come from ISP-RJ; individual records are fictitious, generated to comply with Brazil's data protection law (LGPD) and calibrated to each police station's real numbers.",
          "<b>Territories are not to blame:</b> the dashboard talks about a place's crime dynamics, never about its residents.",
          "<b>Assumptions in plain sight:</b> program effects and prison costs are adjustable in the simulator, and the recommendation always proposes a pilot with a comparison group."
        ] },
        { h: "Main Components", ul: [
          "<b>Python + Plotly Dash:</b> interactive dashboard where filtering by zone, neighborhood, age or crime (or clicking a chart) recalculates the whole page; charts with the conclusion in the title and a budget simulator.",
          "<b>JavaScript:</b> in-browser dashboard interactions and a three-step guide on the first visit.",
          "<b>Scikit-learn:</b> TF-IDF and LSA (SVD) indexes for the RAG; classification of profile, risk and recommended program.",
          "<b>ReportLab + Matplotlib:</b> PDF report generated on the server, without a browser.",
          "<b>Docker + Render:</b> the image downloads the ISP database and builds the AI index during the build; published on the free plan, with GitHub Actions keeping the app awake."
        ] }
      ]
    },

    "altivo": {
      title: "Altivo · RAG AI Agent for B2B Customer Service and Sales",
      subtitle: "From the first \"I need to reach 9 m\" to the right salesperson calling back, with a queue, deadlines and measured accuracy",
      summary: "Altivo is an AI agent that serves the customers of an aerial work platform rental company. It answers technical questions, recommends the right machine for the job's height and site, checks available fleet, simulates the quote and, when the customer is ready to close, hands the conversation to the right salesperson in the region, with a queue, a contact deadline and a ready-made briefing. The sales team gets a copilot and a dashboard, and the manager tracks the assistant's accuracy. The company is fictitious: catalog, customers, salespeople and documents were created for the project. 🌐 <a href=\"https://altivo.onrender.com/\" target=\"_blank\" rel=\"noopener\">Open the app</a>",
      links: ["Open Altivo", "GitHub repository"],
      intro: ["Renting an aerial work platform requires answering technical questions before any price: does the machine reach 9 m? Does it fit through an 80 cm door? Can it run on diesel in a closed warehouse? Altivo answers these on the spot, with the calculation done in code and the source cited, and only calls a salesperson when the customer is ready, passing along a summary of the conversation. The core idea is a <b>minimal harness</b>: the model decides which tool to use, but price, specs, lead score and routing are calculated by tested functions."],
      sections: [
        { h: "What it does", ul: [
          "<b>For the customer:</b> answers questions about height, reach, load, width, floor, power source and training; recommends equipment with safety alerts; checks availability by branch and simulates the quote with the cheapest rate combination plus freight; cites the source for policies, standards and FAQ.",
          "<b>Handoff:</b> qualifies the lead (score from 0 to 100) and passes it to the right salesperson, showing a countdown until they call. If the regional team is full, the customer sees their position in the queue, which updates on its own.",
          "<b>For the salesperson:</b> a copilot that answers questions about their own target, conversion and accounts, and a dashboard with the service queue, each customer's briefing and the <i>Take</i> and <i>Close</i> buttons. When they close one, the next compatible customer in the queue is assigned automatically.",
          "<b>For the manager:</b> team ranking, revenue by category, fleet utilization, agent health (cache, latency, failures) and the assistant's accuracy."
        ] },
        { h: "How the agent works", ol: [
          "<b>Classification:</b> identifies the intent and rewrites the question so it stands on its own, without depending on the history.",
          "<b>Semantic cache:</b> static-knowledge questions that were already answered (similarity of 0.92 or more) come back from the cache without calling the model.",
          "<b>Agent with tools:</b> Gemini chooses among 16 tools, enabled according to the role of whoever is asking (visitor, customer, salesperson or manager), with a limit of 5 steps per question.",
          "<b>Calculation in code:</b> rates, recommendation, lead score and routing live in pure, tested functions; the model only chooses and explains.",
          "<b>Live answers:</b> the API streams the progress of each step (SSE), and the answer arrives with its sources and product, comparison or quote cards."
        ] },
        { h: "RAG", ul: [
          "<b>Sources:</b> 9 in-house documents (policies, FAQ, standards, logistics) and 25 technical sheets generated from the catalog.",
          "<b>Chunking:</b> by section, 300 to 800 tokens with overlap, one chunk per question in the FAQ and a header with the document and section.",
          "<b>Hybrid search:</b> vector search (Gemini embeddings with an HNSW index in pgvector) and Portuguese full-text search, fused with Reciprocal Rank Fusion, with an optional reranker.",
          "<b>Incremental indexing:</b> only reindexes what changed; if the embedding model changes, it reindexes everything and clears the cache."
        ] },
        { h: "Queue and routing to salespeople", ul: [
          "Each salesperson serves a few customers at a time; when no eligible salesperson has room, the customer joins the queue, protected by a lock in Postgres.",
          "<b>Accounts first:</b> existing customers go back to their own salesperson, if they have room.",
          "<b>Eligibility:</b> the salesperson must cover the state and have the seniority for the deal size (senior above R$ 30k, <i>key account</i> above R$ 120k).",
          "<b>Scoring:</b> specialty, segment, 90-day conversion and free capacity. Every decision is logged with the candidates and their scores."
        ] },
        { h: "Security", ul: [
          "Customer and salesperson identity comes from the session token; no tool accepts these as arguments.",
          "The database user the agent runs as only reads dbt's final tables and only writes to its own area; raw data is out of its reach.",
          "Signed sessions, a per-minute question limit and tests for tampered tokens, role permissions and attempts to change the agent's instructions."
        ] },
        { h: "Measured accuracy", ul: [
          "<b>279 questions with an answer key</b>, most calculated directly from the technical sheets (for example, how many people fit on a model's platform).",
          "Four evaluation suites: intent, retrieval (hit in the top 5 and mean rank), end to end (right tool and right fact in the answer) and Ragas, with Gemini as the judge.",
          "Results appear on the manager's dashboard itself, next to production numbers: conversion of handed-off customers, first-contact deadline met and positive ratings."
        ] },
        { h: "Main Components", ul: [
          "<b>LangGraph:</b> the agent graph with classification, cache, tools, answer and memory.",
          "<b>Google Gemini:</b> the agent model, a lightweight model for classification and briefings, and embeddings.",
          "<b>PostgreSQL 16 + pgvector:</b> business data, knowledge base with vector and text search, memory, cache, leads and queue.",
          "<b>dbt:</b> turns the data into ready-made tables for the copilot and dashboards, with quality tests.",
          "<b>FastAPI:</b> streaming chat, dashboards, queue, demo authentication and rate limiting.",
          "<b>React + TypeScript:</b> chat with a height gauge, product cards, comparisons, quotes and the sales dashboard, on mobile too.",
          "<b>Langfuse and structured logs:</b> tracing of each agent step, tokens and user feedback.",
          "<b>Docker + Render:</b> a single image with front end and API; on startup it runs migrations, generates the data, runs dbt and indexes the knowledge base."
        ] }
      ],
      images: [
        "Recommendation: the gauge shows which machines reach the requested height",
        "Handoff: the regional salesperson is chosen and a countdown shows when they'll call",
        "Salesperson dashboard: target, revenue, fleet, service queue and team",
        "Accuracy and precision: offline evaluation next to production numbers"
      ]
    },

    /* ===================== APPS SCRIPT ===================== */
    "nba": {
      title: "NBA LLM Agents",
      summary: "A web app built with Google Apps Script that shows the performance of about 2,200 NBA players from the 1996-97 to 2022-23 seasons, each with their official photo. It also includes a generative AI analyst (Google Gemini) that answers questions in Portuguese by querying the real data, without making up numbers.",
      links: ["Open the published app", "GitHub repository"],
      intro: ["The goal is to turn a raw play-by-play dataset (2.2 GB) into per-player, per-season statistics and present them in a visual, free app that runs 24/7 on Google's servers, with no server of its own and no paid BI tool."],
      sections: [
        { h: "Project Goals", ul: [
          "Calculate player statistics from the play-by-play data, since the Kaggle dataset doesn't include them. The calculated averages are within 0.1 points of the official ones (Kobe Bryant 2005-06: 35.5 vs 35.4).",
          "Process the large data volume locally with Python and pandas and send only aggregated data to the cloud.",
          "Link each player to the right Wikipedia article through their official NBA id in Wikidata, without mixing up namesakes.",
          "Build an AI agent that answers based on real data queries, using function calling.",
          "Keep costs at zero and infrastructure simple: everything runs on Google (Apps Script, Sheets, Cache), deployed with clasp.",
          "Deliver a polished experience on desktop and mobile, with accessibility (keyboard, screen readers, reduced motion)."
        ] },
        { h: "Solution Architecture", ul: [
          "<b>Source:</b> the public wyattowalsh/basketball dataset on Kaggle.",
          "<b>Preparation (local):</b> preparar_dados.py reads the play-by-play data and turns each event into a statistic (points, shots, rebounds, assists, steals, blocks and turnovers).",
          "<b>Biographies:</b> biografias.py queries Wikidata and links 2,167 players to Wikipedia articles (1,253 in Portuguese and 914 translated from English).",
          "<b>Load:</b> the aggregated data is embedded in the project and sent to Google with clasp.",
          "<b>Storage:</b> on first access, the app automatically creates a Google Sheet with the data in Drive.",
          "<b>Backend:</b> Code.gs reads the sheet, caches the results and exposes the agent's functions.",
          "<b>App:</b> the HTML, CSS and JavaScript interface shows the gallery, the player profile and the charts. Gemini answers in the chat with tables and photos of the players mentioned."
        ] },
        { h: "Main Components", ul: [
          "<b>Python pipeline (pandas):</b> downloads the Kaggle dataset, calculates statistics from the plays and generates the app's data files.",
          "<b>Google Apps Script:</b> backend and hosting for the web app, free and with no server of its own.",
          "<b>Google Sheets:</b> the database queried by the app and the agent.",
          "<b>Google Gemini:</b> AI analyst with function calling (buscar_jogadores, performance_jogador, biografia_jogador, ranking_jogadores). It fetches the numbers from the sheet before answering and, if the main model is overloaded, the app retries and switches to a lighter model.",
          "<b>Web interface:</b> gallery with instant search and filters (Active, Top 75), profile with averages, shooting percentages and totals, interactive per-season chart (regular season and playoffs), biography with a source link and a mobile layout with the chat in a drawer.",
          "<b>Wikidata and Wikipedia:</b> source of the biographies, translated by LanguageApp when only available in English.",
          "<b>NBA CDN:</b> source of the players' official photos.",
          "<b>clasp:</b> pushes the code and publishes new versions while keeping the same URL."
        ] }
      ]
    },
    "atlas": {
      title: "Atlas LLM Agents",
      summary: "A web app built with Google Apps Script that shows an interactive social equality map of Brazil's 27 states and 5,570 municipalities. Each place appears with its official flag, and 13 social and economic indicators can color the heat map. The app also has a generative AI analyst (Google Gemini) that tells the story behind each place's name and writes inequality diagnoses in Portuguese based on real IBGE figures, without making up statistics.",
      links: ["Open the published app", "GitHub repository"],
      intro: ["The goal is to bring public data scattered across several sources (IBGE, UNDP, Wikidata and Wikipedia) into a single visual app. It is free and runs 24/7 on Google's servers, with no server of its own, no database and no paid BI tool."],
      sections: [
        { h: "Project Goals", ul: [
          "Cross official data from different sources live: 2022 Census, Municipal GDP, IBGE Cidades, UNDP and Wikidata. Everything is linked by each municipality's IBGE code, without mixing up cities with the same name.",
          "Make inequality visible, not just the average. The app shows literacy by race and by sex, with the gap in percentage points. Example: in Belo Horizonte, 98.7% among white people versus 94.1% among Indigenous people.",
          "Create an Equality Index (0 to 100) that sums up HDI, education, health, sanitation and poverty in a single number, comparing each municipality with the others in the same state.",
          "Show the flag of every state and municipality, fetching the images from Wikidata and Wikimedia Commons.",
          "Use generative AI with real data. Gemini receives the place's indicators and rankings before answering and cites the numbers with year and source.",
          "Keep costs at zero and infrastructure simple: everything runs on Google (Apps Script and Cache), deployed with clasp.",
          "Deliver an unusual visual experience on desktop and mobile: animated zoom when entering a state, municipalities appearing in a wave from the click, a floating card with an animated flag and a 3D flag that tilts with the mouse. The app has keyboard shortcuts and respects the reduced-motion preference."
        ] },
        { h: "Solution Architecture", ul: [
          "<b>Sources:</b> IBGE public APIs (Meshes, Aggregates/SIDRA, Surveys and Locations), Wikidata (SPARQL), Wikimedia Commons and Wikipedia.",
          "<b>On-demand loading:</b> on open, the app downloads only the states. A state's municipalities (boundaries, indicators and flags) are downloaded the first time the user enters it and kept in memory.",
          "<b>Batch queries:</b> municipal indicators are requested in blocks of 80 municipalities, with 4 parallel requests. Minas Gerais, for example, has 853 municipalities.",
          "<b>Server fallback:</b> if the browser can't reach the APIs within 20 seconds (on a corporate network, for example), the data is fetched by Google's own server instead, with a 6-hour cache and access restricted to an allowlist of domains.",
          "<b>Backend:</b> Code.gs serves the page, calls Gemini with the key stored in the script Properties (never in the browser) and caches the answers.",
          "<b>App:</b> the HTML, CSS and JavaScript (D3.js) interface draws the map, the legend with the value distribution, the place panel and the chat."
        ] },
        { h: "Main Components", ul: [
          "<b>Google Apps Script:</b> backend and hosting for the web app, free and with no server of its own.",
          "<b>IBGE APIs:</b> state and municipal boundaries, 2022 Census (population, area, density, literacy by race and sex), GDP and its breakdown by sector, infant mortality, school enrollment, formal employment, average salary, sanitation and income.",
          "<b>Wikidata and Wikimedia Commons:</b> municipal flags and coats of arms, municipal HDI and the link to the right Wikipedia article.",
          "<b>Wikipedia:</b> summary of each state and municipality.",
          "<b>Google Gemini:</b> AI analyst with three modes: <i>Name history</i> (etymology, timeline and the meaning of the flag, using Google Search as a source and listing the links), <i>Equality diagnosis</i> (where the inequality is, the strengths and three public policy priorities) and <i>Free chat</i> (questions about the selected place). If a model is unavailable, the app automatically switches to the next one on the list.",
          "<b>D3.js:</b> map drawing, animated zoom, color scales and time-series charts. The library is bundled with the project so it doesn't depend on an external site.",
          "<b>clasp:</b> pushes the code from VS Code to Apps Script and publishes new versions while keeping the same URL."
        ] },
        { h: "Web interface", ul: [
          "Heat map with 13 indicators.",
          "Floating card with flag, value and ranking position.",
          "Legend with distribution, median, top-10%-to-bottom-10% ratio, and the 5 best and 5 worst.",
          "Panel with three tabs (Overview, Equality, and History &amp; AI).",
          "Instant search across all 5,570 municipalities (Ctrl K).",
          "Mobile layout with the panel in a drawer."
        ] }
      ]
    },

    /* ===================== LANGCHAIN ===================== */
    "revisa-in": {
      title: "Revisa.In",
      summary: "revisa.in is a web app that reviews LinkedIn profiles with generative AI (Google Gemini) the way a senior Recruitment and Selection specialist would. The user pastes the profile link, enters the role they're looking for and, ideally, uploads the PDF that LinkedIn itself generates. In under a minute and a half, they get a visual report with a score per section, a reading of their career at each company, skills to develop, rewritten texts ready to paste and an action plan.",
      links: ["Open Revisa.In", "GitHub repository"],
      intro: ["The goal is to turn a LinkedIn profile into a practical, well-grounded diagnosis. Before evaluating, the AI searches the web for what the market asks for that role today. The app works for any profession, runs 24/7 in the cloud and has zero infrastructure cost."],
      sections: [
        { h: "Project Goals", ul: [
          "Evaluate profiles from any field (health, law, sales, engineering, education, technology...) with the criteria of a real screening: showing up in recruiter searches, clarity within seconds, proven skills, seniority and red flags.",
          "Base recommendations on current market data. A research step with Google Search built into Gemini gathers the skills, tools, keywords and certifications asked for the role and shows the sources consulted.",
          "Tell the person's professional story: time at each company, a description of each company and a chapter-based timeline, with each experience rewritten in the format that works best on LinkedIn.",
          "Ensure reliable answers. The AI output follows a structured, validated format, the AI never makes up numbers (it uses placeholders such as [X%] for the person to fill in) and only uses facts from the profile itself.",
          "Work around LinkedIn's blocking legitimately. The main path is the profile's official PDF. Without it, the app searches the web for the profile's public information and runs a partial analysis, stating this clearly in the report.",
          "Keep costs at zero and infrastructure simple: free Gemini API, free hosting on Render and automatic deployment on every push to GitHub.",
          "Deliver a polished experience on desktop and mobile, with interactive charts, a branded custom PDF and accessibility (keyboard, screen readers, reduced motion)."
        ] },
        { h: "Solution Architecture", ul: [
          "<b>Input:</b> profile link, target role and, optionally, the PDF exported from LinkedIn or pasted text.",
          "<b>Profile reading:</b> extractor.py extracts the text from the PDF with pypdf and tries to read the public page with httpx and BeautifulSoup. If LinkedIn blocks it and there's no PDF, a LangChain chain uses Gemini with Google Search to find the public information for that exact profile, without confusing people with similar names.",
          "<b>Step 1, market research:</b> Gemini searches the web for what the market asks for the role and returns a briefing with sources.",
          "<b>Step 2, analysis:</b> Gemini evaluates the profile based on that research and returns a structured answer validated by Pydantic models. If the answer comes back incomplete, the chain automatically retries.",
          "<b>Backend:</b> FastAPI receives the request, applies the usage limit (5 analyses every 10 minutes per person, not counting AI failures) and serves the API and the app pages.",
          "<b>App:</b> the plain HTML, CSS and JavaScript interface builds the report with SVG charts and lets the user download the custom PDF.",
          "<b>Hosting:</b> Render publishes the app from GitHub. The API key lives in an environment variable and never goes into the repository."
        ] },
        { h: "Main Components", ul: [
          "<b>Python + FastAPI:</b> backend, PDF reading, usage limits, retries and page serving.",
          "<b>LangChain:</b> organizes three reusable chains: public profile search; market research with sources; analysis with structured output and automatic retry.",
          "<b>Google Gemini (free API):</b> AI analyst acting as a recruitment specialist. Uses Google Search as a tool to research the market in real time.",
          "<b>Pydantic:</b> defines the exact format of the AI's answer (scores from 0 to 100, years per company, skill levels), ensuring the charts always receive valid data.",
          "<b>Custom PDF:</b> report with a revisa.in branded cover, header, footer, page numbers and a print-ready layout.",
          "<b>Responsive layout:</b> tested on 360 px and 390 px phone screens, with charts that adapt and respond to touch.",
          "<b>Render:</b> free hosting with HTTPS and automatic deployment on every git push."
        ] },
        { h: "Web interface", ul: [
          "Home page with visual effects and sample charts.",
          "Form with PDF upload and a \"Try again\" button when the analysis fails.",
          "Report with an overall score gauge and indicators for findability, clarity, proof of results and fit for the role.",
          "Chart of time at each company with a company card and a chapter-based timeline.",
          "Donut chart of strengths and skill bars (current × expected).",
          "Matching roles, headlines, a rewritten About section, keywords and post ideas."
        ] }
      ]
    }
  }
};
