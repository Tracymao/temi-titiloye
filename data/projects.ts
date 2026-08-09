import { Project } from "@/types/project";

export const projects: Project[] = [

  {
  slug: "enterprise-compliance-intelligence-platform",

  title: "Enterprise Compliance Intelligence Platform",

  featured: true,

  type: "Professional Experience",

  summary:
    "Centralised compliance analytics platform that transforms fragmented operational data into actionable business intelligence.",

  image: "/projects/project-1.png",

  technologies: [
    "Python",
    "SQL",
    "Azure",
    "Power BI",
  ],

  github: "#",

  live: "#",

  challenge:
    "Compliance reporting relied on fragmented operational data spread across multiple systems, making governance reporting slow and inconsistent.",

  approach:
    "Designed a cloud-native analytics platform that consolidated operational datasets into a unified reporting layer with automated data processing and executive dashboards.",

  features: [
    "Automated compliance reporting",
    "Interactive Power BI dashboards",
    "Role-based analytics",
    "Cloud-native data pipelines",
  ],

  results: [
    "Reduced manual reporting effort",
    "Improved compliance visibility",
    "Faster executive decision-making",
    "Scalable reporting architecture",
  ],

  lessons:
    "Building reliable data platforms requires balancing governance, automation and usability to create systems stakeholders trust.",
},

{
  slug: "ai-document-intelligence",

  title: "AI Document Intelligence Platform",

  featured: true,

  type: "Portfolio Project",

  summary:
    "An AI-powered platform that automates document classification, extraction, and semantic search using OCR and large language models.",

  image: "/projects/project-2.png",

  technologies: [
    "Python",
    "Azure AI",
    "OpenAI",
    "Docker",
    "PostgreSQL"
  ],

  github: "#",

  live: "#",

  challenge:
    "Business-critical information was buried across thousands of contracts, policies, and compliance documents, making retrieval slow and highly manual.",

  approach:
    "Designed an AI-powered document intelligence platform combining OCR, vector embeddings, and large language models to automatically classify, extract, and semantically search enterprise documents.",

  features: [
    "AI-powered document classification",
    "Semantic search using vector embeddings",
    "Automated metadata extraction",
    "Natural language document querying"
  ],

  results: [
    "Reduced document retrieval time dramatically",
    "Improved search accuracy across large repositories",
    "Minimized manual processing effort",
    "Enabled faster business decision-making"
  ],

  lessons:
    "Successful AI systems depend as much on high-quality data pipelines and governance as they do on the language model itself."
},

{
  slug: "cloud-data-lake-platform",

  title: "Cloud Data Lake & Analytics Platform",

  featured: true,

  type: "Portfolio Project",

  summary:
    "A scalable cloud-native data platform that centralizes enterprise data for analytics, reporting, and machine learning.",

  image: "/projects/project-3.png",

  technologies: [
    "Azure",
    "Python",
    "SQL",
    "Databricks",
    "Power BI"
  ],

  github: "#",

  live: "#",

  challenge:
    "Operational data existed across disconnected systems, creating inconsistent reporting and limiting analytical capabilities.",

  approach:
    "Built a modern cloud data platform using automated ingestion pipelines, scalable storage, and curated analytical datasets to provide a trusted source of business intelligence.",

  features: [
    "Automated ETL pipelines",
    "Centralized enterprise data lake",
    "Analytics-ready data models",
    "Interactive executive dashboards"
  ],

  results: [
    "Improved reporting consistency",
    "Reduced manual data preparation",
    "Accelerated analytics delivery",
    "Supported future AI initiatives"
  ],

  lessons:
    "Scalable analytics platforms require strong governance, automation, and clear ownership of data assets."
},

{
  slug: "customer-analytics-platform",

  title: "Customer Analytics & Marketing Intelligence",

  featured: true,

  type: "Portfolio Project",

  summary:
    "An analytics platform that transforms customer interaction data into actionable insights for marketing and growth teams.",

  image: "/projects/project-4.png",

  technologies: [
    "Python",
    "SQL",
    "Power BI",
    "Google Analytics",
    "Azure"
  ],

  github: "#",

  live: "#",

  challenge:
    "Marketing teams lacked a unified view of customer engagement across multiple acquisition channels.",

  approach:
    "Developed automated reporting pipelines and interactive dashboards that consolidated customer behaviour, campaign performance, and conversion metrics.",

  features: [
    "Customer segmentation",
    "Marketing performance dashboards",
    "Campaign attribution",
    "KPI monitoring"
  ],

  results: [
    "Improved campaign visibility",
    "Supported data-driven marketing decisions",
    "Reduced reporting effort",
    "Enhanced customer insight"
  ],

  lessons:
    "Reliable analytics depend on consistent data definitions and close collaboration between technical and business stakeholders."
},

{
  slug: "financial-risk-analytics",

  title: "Financial Risk & Fraud Analytics",

  featured: false,

  type: "Concept Demonstration",

  summary:
    "A real-time analytics solution for monitoring financial transactions and identifying potential fraud indicators.",

  image: "/projects/project-5.png",

  technologies: [
    "Python",
    "SQL",
    "Azure",
    "Power BI",
    "Machine Learning"
  ],

  github: "#",

  live: "#",

  challenge:
    "Large transaction volumes made manual fraud detection inefficient and delayed operational response.",

  approach:
    "Designed automated data pipelines and analytical models that continuously monitored transactional behaviour and highlighted anomalous patterns for investigation.",

  features: [
    "Risk scoring",
    "Anomaly detection",
    "Executive dashboards",
    "Automated alerts"
  ],

  results: [
    "Improved fraud visibility",
    "Reduced manual investigation time",
    "Accelerated operational response",
    "Strengthened governance reporting"
  ],

  lessons:
    "Real-time analytics require resilient pipelines, trustworthy data quality, and clear operational workflows."
},

{
  slug: "predictive-maintenance-platform",

  title: "AI-Powered Predictive Maintenance Platform",

  featured: false,

  type: "Concept Demonstration",

  summary:
    "A machine learning platform that predicts equipment failures using IoT sensor data and historical maintenance records.",

  image: "/projects/project-6.png",

  technologies: [
    "Python",
    "Azure ML",
    "SQL",
    "Docker",
    "Power BI"
  ],

  github: "#",

  live: "#",

  challenge:
    "Unexpected equipment failures caused costly downtime and inefficient maintenance scheduling.",

  approach:
    "Built an end-to-end predictive maintenance solution that combined IoT telemetry, historical maintenance data, and machine learning models to forecast equipment failures.",

  features: [
    "Predictive failure modelling",
    "IoT data ingestion",
    "Maintenance forecasting",
    "Operational dashboards"
  ],

  results: [
    "Reduced unplanned downtime",
    "Improved maintenance planning",
    "Optimized operational efficiency",
    "Provided data-driven maintenance insights"
  ],

  lessons:
    "Predictive AI solutions deliver the greatest value when integrated into existing operational processes rather than operating as standalone models."
}

];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}