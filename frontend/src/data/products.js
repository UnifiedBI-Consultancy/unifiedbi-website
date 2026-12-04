export const PRODUCTS = [
    {
        id: "audit360",
        name: "DataAudit360",
        tagline: "Infrastructure Assessment",
        icon: "🔍",
        headline: "A structured 5–7 day assessment of your data infrastructure: what you have, what's working, and where the gaps are.",
        price: "$4,500",
        priceNote: "SME pricing · $9,500 enterprise",
        duration: "5–7 business days",
        color: "var(--primary-blue)",
        perfect: "Suitable for organisations with growing data complexity but unclear visibility into the current state of their infrastructure.",
        deliverables: [
            "Complete review of current data infrastructure",
            "Data quality assessment",
            "Analytics maturity score (out of 100)",
            "Technology stack review",
            "Skill gap analysis",
            "20–30 page detailed report",
            "Quick-wins list",
            "12-month strategic roadmap",
            "1-hour executive debrief"
        ],
        process: [
            ["Day 1", "Kickoff & access", "2-hour kickoff call, document collection"],
            ["Days 2–3", "Discovery", "Stakeholder interviews, data sampling"],
            ["Days 4–5", "Analysis", "Maturity scoring, quality testing, gap analysis"],
            ["Day 6", "Report drafting", "Synthesis, recommendation prioritization"],
            ["Day 7", "Delivery", "Final report, 1-hour executive presentation"]
        ],
        notIncluded: ["Implementation of recommendations", "Custom code or pipeline development", "Vendor procurement"],
        cta: "Enquire about DataAudit360"
    },
    {
        id: "pulse",
        name: "DataPulse",
        tagline: "Executive Dashboard",
        icon: "📊",
        headline: "For teams that need a reliable executive dashboard connected to live data sources — delivered within a week.",
        price: "$3,500",
        priceNote: "SME · up to 3 sources",
        duration: "7 business days",
        color: "var(--accent-text)",
        perfect: "Suitable for teams where executive reporting still relies on manually maintained spreadsheets and end-of-week data pulls.",
        deliverables: [
            "1-hour discovery call",
            "Connect up to 3 data sources",
            "Up to 5 dashboard pages",
            "KPI definitions",
            "1 round of revisions",
            "Training handover",
            "14 days post-launch support"
        ],
        process: [
            ["Day 1", "Discovery", "60-min call to define KPIs and sources"],
            ["Days 2–3", "Connection", "Connect sources, build data model"],
            ["Days 4–5", "Build", "Design and build all 5 pages"],
            ["Day 6", "Review", "Walkthrough call, apply revisions"],
            ["Day 7", "Handover", "30-min training, deliver dashboard"]
        ],
        notIncluded: ["Severe data cleaning", "Custom data pipelines", "Ongoing monthly updates"],
        cta: "Enquire about DataPulse"
    },
    {
        id: "flow",
        name: "DataFlow",
        tagline: "Data Warehouse Foundation",
        icon: "🌊",
        headline: "A complete cloud data warehouse foundation: warehouse provisioned, pipelines built, transformations structured, and your team trained to run it.",
        price: "$12,000",
        priceNote: "Starting · scope-dependent",
        duration: "3–4 weeks",
        color: "#2d6a4f",
        perfect: "Suitable for organisations that have outgrown their current data setup and need a reliable, centralised foundation for analytics and reporting.",
        deliverables: [
            "Cloud warehouse setup (BigQuery / Snowflake)",
            "ELT pipelines for up to 5 sources",
            "Complete dbt project setup",
            "Data quality tests",
            "Airflow orchestration",
            "Architecture documentation",
            "2-hour knowledge transfer",
            "30 days support"
        ],
        process: [
            ["Week 1", "Discovery & architecture", "Source inventory, design, sign-off"],
            ["Week 2", "Warehouse & ingestion", "Provision, build ELT, raw layer"],
            ["Week 3", "Transformation", "Build dbt staging and marts"],
            ["Week 4", "Orchestration", "Set up DAGs, training, go-live"]
        ],
        notIncluded: ["BI dashboards (add DataPulse)", "More than 5 sources", "Real-time / streaming pipelines"],
        cta: "Enquire about DataFlow"
    },
    {
        id: "ready",
        name: "DataReady",
        tagline: "ML Readiness Assessment",
        icon: "🎯",
        headline: "A rigorous two-week assessment of your readiness for machine learning — evaluating data quality, infrastructure maturity, and use case viability before any development begins.",
        price: "$6,500",
        priceNote: "Fixed price",
        duration: "2 weeks",
        color: "#7b2d8e",
        perfect: "Suitable for leadership teams evaluating AI investment who need an honest assessment of their data readiness before committing to development.",
        deliverables: [
            "5 stakeholder interviews",
            "Data infrastructure audit",
            "Top 3 datasets quality assessment",
            "Use case prioritization workshop",
            "20–30 page report with ML Readiness Score",
            "Gap analysis",
            "6-month implementation roadmap",
            "Leadership presentation"
        ],
        process: [
            ["Week 1, Days 1–3", "Interviews", "60-min interviews with leaders"],
            ["Week 1, Days 4–5", "Data assessment", "Audit infrastructure, score datasets"],
            ["Week 2, Days 1–3", "Use case workshop", "Identify and rank ML opportunities"],
            ["Week 2, Days 4–5", "Report", "Synthesize and present"]
        ],
        notIncluded: ["Actual model development", "Implementation of recommendations", "Cloud or ML tooling procurement"],
        cta: "Enquire about DataReady"
    },
    {
        id: "shield",
        name: "DataShield",
        tagline: "Governance Starter",
        icon: "🛡️",
        headline: "A three-week governance engagement: data catalogued, PII classified, quality rules implemented, and ownership documented.",
        price: "$8,500",
        priceNote: "Fixed price",
        duration: "3 weeks",
        color: "#1a5276",
        perfect: "Suitable for organisations that are scaling rapidly or preparing for a regulatory compliance review.",
        deliverables: [
            "Data inventory (50 datasets)",
            "PII identification and classification",
            "30 quality rules implemented",
            "Data ownership RACI matrix",
            "Customised governance policy",
            "3-month roadmap",
            "2-hour training session"
        ],
        process: [
            ["Week 1", "Discovery", "Catalogue assets, classify PII"],
            ["Week 2", "Rules & framework", "Implement 30 quality rules, draft policy"],
            ["Week 3", "Documentation", "Finalise docs, conduct training"]
        ],
        notIncluded: ["Full enterprise governance programme", "MDM implementation", "Compliance certification"],
        cta: "Enquire about DataShield"
    },
];

// O(1) lookup map
export const PRODUCTS_MAP = new Map(PRODUCTS.map((p) => [p.id, p]));
