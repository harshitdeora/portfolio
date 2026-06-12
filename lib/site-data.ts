import {
  BrainCircuit,
  BriefcaseBusiness,
  Cpu,
  DatabaseZap,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Network,
  Orbit,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Waypoints
} from "lucide-react";

export const siteConfig = {
  name: "Harshit Deora",
  displayName: "HARSHIT DEORA",
  role: "AI & Data Science Undergraduate @ IIT Jodhpur",
  description: "Building scalable software, intelligent systems, and production-grade applications.",
  focus: ["Full Stack Development", "Distributed Systems", "AI Engineering"],
  url: "https://harshitdeora.dev",
  github: "https://github.com/harshitdeora",
  linkedin: "https://in.linkedin.com/in/harshit-deora-96741a330"
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const aboutAreas = [
  { label: "Full Stack Development", icon: Layers3 },
  { label: "Distributed Systems", icon: Network },
  { label: "Artificial Intelligence", icon: BrainCircuit },
  { label: "Backend Infrastructure", icon: ServerCog },
  { label: "System Design", icon: Cpu },
  { label: "Data Engineering", icon: Orbit }
];

export const timeline = [
  {
    year: "2024",
    label: "IIT Jodhpur",
    detail: "Started B.Tech in AI & Data Science with a focus on software fundamentals, math, and systems thinking."
  },
  {
    year: "2025",
    label: "AI Research at EduSynth",
    detail: "Worked on local RAG, OCR ingestion, multi-LLM pipelines, and context-aware retrieval."
  },
  {
    year: "2026",
    label: "Industry Experience at QuickIntell",
    detail: "Built production modules, backend integrations, and AI extraction workflows for real users."
  }
];

export const experiences = [
  {
    company: "QuickIntell",
    role: "Full Stack Developer Intern",
    icon: BriefcaseBusiness,
    highlights: [
      "Built production-grade modules",
      "Integrated backend services",
      "Developed AI extraction workflows",
      "Improved production reliability"
    ],
    tech: ["Next.js", "Python", "tRPC"]
  },
  {
    company: "EduSynth",
    role: "Undergraduate Researcher",
    icon: GraduationCap,
    highlights: [
      "Built local RAG systems",
      "Multi-LLM pipelines",
      "OCR workflows",
      "Context-aware retrieval"
    ],
    tech: ["FastAPI", "ChromaDB", "LLM"]
  }
];

export const projects = [
  {
    title: "Orchestron",
    subtitle: "Distributed DAG Task Scheduler",
    href: "https://github.com/harshitdeora/task-schedular",
    category: "System Design | Distributed Systems",
    description:
      "Built a distributed task orchestration platform for scheduling and executing large-scale DAG-based workflows with reliability, scalability, and fault tolerance.",
    highlights: [
      "Distributed queue orchestration",
      "Executor-based task execution model",
      "Real-time workflow monitoring",
      "Failure recovery and retry mechanisms"
    ],
    metrics: ["Sub-second task dispatch", "Horizontal worker scalability"],
    tech: ["Node.js", "Redis", "MongoDB"],
    icon: Waypoints
  },
  {
    title: "Minitrue",
    subtitle: "A Decentralised Time-Series IoT Database",
    href: "https://github.com/harshitdeora/minitrue",
    category: "Distributed Systems",
    description:
      "Built a leaderless peer-to-peer time-series database designed for scalable IoT workloads with efficient storage, low latency, and distributed querying.",
    highlights: [
      "Gossip-based cluster communication",
      "Consistent hashing",
      "Compressed storage architecture",
      "Distributed query execution"
    ],
    metrics: ["90% Storage Reduction", "Sub-20ms Latency"],
    tech: ["Go", "React", "MQTT"],
    icon: DatabaseZap
  },
  {
    title: "PrivacyGuard",
    subtitle: "AI Powered Privacy Policy Analyzer",
    href: "https://github.com/harshitdeora/privacyguard",
    category: "AI | Security",
    description:
      "Built an AI-powered platform for analyzing privacy policies using automated extraction, structured processing, and intelligent insights generation.",
    highlights: [
      "Automated policy scraping",
      "Secure processing workflows",
      "LLM-powered analysis",
      "High-throughput architecture"
    ],
    metrics: ["Large-scale policy processing", "Reduced manual review effort"],
    tech: ["React", "FastAPI", "Docker"],
    icon: ShieldCheck
  },
  {
    title: "BitVision",
    subtitle: "Bitcoin Price Prediction",
    href: "https://github.com/harshitdeora/BitVision",
    category: "AI | Machine Learning | Time Series",
    description:
      "Built an end-to-end Bitcoin analytics and forecasting platform combining visualization, feature engineering, and predictive modeling.",
    highlights: [
      "Historical data ingestion and preprocessing",
      "Technical indicators engineering",
      "Ridge Regression forecasting",
      "SHAP explainability"
    ],
    metrics: ["63.5% Directional Accuracy", "Sharpe Ratio: 2.94"],
    tech: ["Python", "Pandas", "Scikit Learn", "PyTorch", "Streamlit", "SHAP"],
    icon: Sparkles
  },
  {
    title: "EduSynth",
    subtitle: "AI-Powered Study Companion",
    href: "https://github.com/harshitdeora/EduSynth",
    category: "AI | Research | RAG",
    description:
      "Built an intelligent study platform using retrieval-augmented generation for contextual learning and knowledge assistance.",
    highlights: [
      "Local RAG system",
      "Multi-LLM orchestration",
      "OCR-based ingestion",
      "Context-aware retrieval"
    ],
    metrics: [],
    tech: ["FastAPI", "ChromaDB", "LLM"],
    icon: BrainCircuit
  }
];

export const skillGroups = [
  { label: "Programming", items: ["C++", "Python", "JavaScript", "TypeScript", "Go", "SQL"] },
  { label: "Frameworks", items: ["React", "Next.js", "Node.js", "FastAPI", "Django"] },
  { label: "AI", items: ["PyTorch", "TensorFlow", "Scikit Learn"] },
  { label: "Cloud", items: ["AWS", "Docker", "Linux", "Vercel"] }
];

export const interests = ["Distributed Systems", "RAG", "System Design", "Production AI", "Backend Scalability"];

export const contactActions = [
  { label: "GitHub", href: siteConfig.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
  { label: "Email", href: "#contact", icon: Mail }
];
