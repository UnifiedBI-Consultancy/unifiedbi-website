export const SERVICES = [
  {
    id: "ml",
    title: "Data Science & AI",
    icon: "🧠",
    desc: "Make better forecasting and risk decisions with practical, validated models.",
    deliverables: [
      "Business question and data readiness assessment",
      "Predictive models and baseline comparisons",
      "Model validation, documentation and limitations",
      "Monitoring and handover plan"
    ],
    tools: [["Modelling", "Python, scikit-learn"], ["Delivery", "SQL, APIs, monitoring"]],
    usecases: ["Forecasting demand from historical operational data", "Supporting risk assessment with explainable models"],
    color: "var(--primary)"
  },
  {
    id: "transformation",
    title: "Digital Transformation",
    icon: "⚙️",
    desc: "Digitize operations with connected workflows, enterprise applications and practical automation.",
    deliverables: [
      "Current workflow assessment and prioritized roadmap",
      "Workflow systems and operational applications",
      "Integration and automation of approved processes",
      "User training, documentation and adoption support"
    ],
    tools: [["Discovery", "Process mapping, workshops"], ["Implementation", "APIs, workflow automation, enterprise applications"]],
    usecases: ["Replacing manual approval chains with accountable workflows", "Connecting operational applications to trusted reporting"],
    color: "var(--primary)"
  },
  {
    id: "strategy",
    title: "Data Strategy & Roadmap",
    icon: "🎯",
    desc: "Define your path to data maturity with a clear, business-aligned vision and implementation plan.",
    deliverables: [
      "Current data maturity assessment",
      "Data vision aligned with business goals",
      "12-24 month implementation roadmap",
      "Quick win identification & long-term investment plan"
    ],
    tools: [["Frameworks", "Data Maturity Model, SWOT Analysis"], ["Planning", "Miro, Roadmap Software"]],
    usecases: ["Organization seeking to move from manual spreadsheets to automated intelligence", "New CDO setting 2-year strategic objectives"],
    color: "var(--brand-blue)"
  },
  {
    id: "bi",
    title: "Business Intelligence & Analytics",
    icon: "📊",
    desc: "Design and build reporting systems that people actually use to drive decisions.",
    deliverables: [
      "Analytics frameworks tied to KPIs",
      "Production dashboards and reporting systems",
      "Tool implementation (Tableau, Looker, Power BI)",
      "Self-service enablement for business teams"
    ],
    tools: [["BI Platforms", "Power BI, Tableau, Looker"], ["Data Ops", "dbt, SQL"]],
    usecases: ["Executive team needing daily visibility into unit economics", "Marketing team requiring self-service attribution reports"],
    color: "#2457A6"
  },
  {
    id: "engineering",
    title: "Data Infrastructure & Engineering",
    icon: "⚙️",
    desc: "Architect and build the reliable backbone of your data organization.",
    deliverables: [
      "Scalable data architecture design",
      "Cloud data warehouse implementation (Snowflake, BigQuery, Redshift)",
      "Data pipelines and ETL/ELT processes",
      "Data lake design and management"
    ],
    tools: [["Warehouses", "Snowflake, BigQuery, Redshift"], ["ETL", "Airbyte, Fivetran, Python"]],
    usecases: ["SaaS company unifying disparate product and billing data", "Enterprise migrating legacy on-prem data to cloud"],
    color: "#22314C"
  },
  {
    id: "governance",
    title: "Data Governance & Quality",
    icon: "🛡️",
    desc: "Establish the trust and standards required for data to be an enterprise asset.",
    deliverables: [
      "Data standards and policies establishment",
      "Data cataloging and metadata management",
      "Data quality frameworks and monitoring",
      "Compliance guidance (GDPR, Kenya DPA 2019)"
    ],
    tools: [["Governance", "Atlan, Collibra, DataHub"], ["Quality", "Great Expectations, dbt tests"]],
    usecases: ["Fintech preparing for regulatory audit", "Retailer resolving conflicting customer data across systems"],
    color: "#22314C"
  },
  {
    id: "ops",
    title: "Analytics Operations (Modern Data Stack)",
    icon: "🚀",
    desc: "Scale your analytics through engineering best practices and modern tooling.",
    deliverables: [
      "Centralized analytics team setup",
      "dbt implementation and best practices",
      "Data modeling and dimensional design",
      "Documentation and knowledge systems"
    ],
    tools: [["Transform", "dbt Core/Cloud"], ["Version Control", "GitHub, GitLab"], ["Docs", "dbt Docs, Castor"]],
    usecases: ["Fast-growing startup scaling from 1 to 10 data analysts", "Company adopting software engineering practices for SQL code"],
    color: "#22314C"
  },
  {
    id: "integration",
    title: "Data Integration",
    icon: "🔗",
    desc: "Connect your ecosystem for a unified view of the business.",
    deliverables: [
      "Disparate system connection",
      "Real-time data syncing",
      "API development for data access",
      "Legacy system modernization"
    ],
    tools: [["Integration", "Zapier, Mulesoft, Custom APIs"], ["Streaming", "Kafka, Pub/Sub"]],
    usecases: ["Logistics firm syncing GPS telematics with ERP in real-time", "Traditional bank exposing legacy data via modern REST APIs"],
    color: "#2457A6"
  },
  {
    id: "migration",
    title: "Cloud Migration for Data",
    icon: "☁️",
    desc: "Modernize your stack with a secure, cost-optimized move to the cloud.",
    deliverables: [
      "On-prem vs. cloud fit assessment",
      "Migration planning and execution",
      "Cloud cost optimization",
      "Hybrid architecture design"
    ],
    tools: [["Cloud", "AWS, GCP, Azure"], ["Migration", "DMS, BigQuery Omni"]],
    usecases: ["Manufacturing firm moving SQL Server to Azure Synapse", "Reducing BigQuery monthly spend through optimized query design"],
    color: "#60a5fa"
  },
  {
    id: "training",
    title: "Training & Capability Building",
    icon: "🎓",
    desc: "Upskill your workforce to foster a truly data-driven culture.",
    deliverables: [
      "Internal team upskilling",
      "Data literacy programs for executives",
      "SQL, Python, and BI tool training",
      "Internal data culture programs"
    ],
    tools: [["Training", "Custom Workshops, LMS"], ["Tools", "Python, SQL, Power BI"]],
    usecases: ["Finance team moving from Excel to SQL/BI", "Board of Directors needing to understand AI/ML implications"],
    color: "#1d4ed8"
  },
  {
    id: "performance",
    title: "Performance Optimization",
    icon: "⚡",
    desc: "Maximize efficiency and minimize costs of your data infrastructure.",
    deliverables: [
      "Query optimization",
      "Database tuning",
      "Cost reduction audits",
      "Infrastructure efficiency"
    ],
    tools: [["Analysis", "Query Profilers, Cost Explorers"], ["DB", "SQL Tuning"]],
    usecases: ["Company cutting monthly Snowflake bill by 30%", "Dashboard refresh time reduced from 2 minutes to 5 seconds"],
    color: "#f59e0b"
  },
  {
    id: "product",
    title: "Product Analytics",
    icon: "📱",
    desc: "Understand and optimize your user's digital journey.",
    deliverables: [
      "User behavior tracking setup",
      "Funnel and cohort analysis frameworks",
      "Product metrics definition",
      "Experimentation infrastructure (A/B testing)"
    ],
    tools: [["Analytics", "Mixpanel, Amplitude, GA4"], ["Tracking", "Segment, GTM"]],
    usecases: ["App developer identifying churn points in onboarding", "SaaS product team measuring feature adoption rates"],
    color: "#10b981"
  },
  {
    id: "financial",
    title: "Financial & Operational Analytics",
    icon: "🏦",
    desc: "Automate complex financial reporting and unit economics.",
    deliverables: [
      "CFO dashboards",
      "Unit economics frameworks",
      "Revenue recognition automation",
      "Budget forecasting systems (statistical)"
    ],
    tools: [["Financial", "Excel, SQL, Python"], ["BI", "Power BI, Tableau"]],
    usecases: ["VC-backed startup calculating real-time LTV/CAC", "Automating monthly revenue recognition for subscription business"],
    color: "#059669"
  },
  {
    id: "decision",
    title: "Data-Driven Decision Making",
    icon: "🧠",
    desc: "Translate insights into action through structured frameworks.",
    deliverables: [
      "Decision framework building",
      "Metrics definition workshops",
      "Executive data literacy",
      "Insight-to-action translation"
    ],
    tools: [["Frameworks", "Decision Logs, OKR Alignment"], ["Workshops", "Design Thinking"]],
    usecases: ["COO needing a framework for data-backed expansion decisions", "Aligning metrics across Siloed Sales and Marketing teams"],
    color: "#4338ca"
  }
];

// O(1) lookup map — use instead of .find() in detail pages
export const SERVICES_MAP = new Map(SERVICES.map((s) => [s.id, s]));
