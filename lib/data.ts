// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update site content. Nothing else needed.
// ─────────────────────────────────────────────────────────────

// Update once the site is deployed to its final domain.
export const siteUrl = "https://santhosh.dev";

export const profile = {
  name: "Santhosh",
  role: "AI Engineer",
  location: "Chennai, Tamil Nadu, India",
  tagline:
    "Building practical AI systems across machine learning, deep learning, computer vision, and generative AI - from model development to deployment.",
  email: "santhoshs1881@gmail.com",
  github: "https://github.com/Wydoinn",
  kaggle: "https://www.kaggle.com/wydoinn",
  x: "https://x.com/Wydoinn_",
  resumeUrl: "/Resume.pdf",
  status: "OPEN_TO_WORK",
};

export const stats = [
  { label: "building", value: "AI Systems" },
  { label: "working with", value: "ML · DL · GenAI" },
  { label: "specialties", value: "Vision + MLOps" },
  { label: "current role", value: "AI Engineer" },
];

export const experience = {
  role: "AI Apprentice",
  company: "CGI Information Systems and Management Consultants",
  period: "Jan 2026 - Present",
  highlights: [
    "Engineered production-oriented GenAI applications using RAG, LangChain, LangGraph, FastAPI, and LLM orchestration workflows.",
    "Built AI systems spanning project governance, recruitment intelligence, and document/data analysis - each with its own retrieval, scoring, and reporting logic.",
    "Designed end-to-end pipelines covering ingestion, retrieval, inference, analytics, orchestration, and deployment.",
    "Implemented RAG pipelines, agentic workflows, embedding-based retrieval, and vector-database integrations.",
    "Deployed AI applications on GCP using Vertex AI with cloud-based model and application deployment workflows.",
  ],
};

export const education = {
  institution: "J.N.N Institute of Engineering",
  degree: "Bachelor of Engineering in Computer Science and Engineering",
  period: "Nov 2021 - May 2025",
  location: "Chennai, Tamil Nadu, India",
};

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  profileUrl: string;
  companyUrl: string;
  date: string;
  paragraphs: string[];
}

// Add future recommendations here. The carousel will automatically include them.
export const testimonials: Testimonial[] = [
  {
    name: "Niraj Mani",
    role: "Manager Engineering & Utilities",
    company: "ITC Limited",
    profileUrl: "https://www.linkedin.com/in/nirrajmani/",
    companyUrl: "https://www.linkedin.com/company/itc-limited/posts/?feedView=all",
    date: "2023",
    paragraphs: [
      "In 2023, we set out to build an experimental AI-driven inventory management system using vision-based detection - work that demanded real skill in both model training and Python.",
      "Finding the right talent was difficult until I found Mr. Santhosh, a committed computer science student, on LinkedIn. Despite his college workload, he took on the challenge with remarkable persistence and problem-solving ability, connecting our YOLO-trained model to its practical application.",
      "His work led to a significant breakthrough - something that had yet to be implemented anywhere in India at the time.",
      "I am confident Santhosh will accomplish great things in the field of AI.",
    ],
  },
];

export type ProjectStatus = "ACTIVE" | "STABLE" | "ARCHIVED";

export interface Project {
  pid: string;
  name: string;
  status: ProjectStatus;
  summary: string;
  detail: string;
  flow?: string[];
  href?: string;
  repo?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    pid: "01",
    name: "VibeGuard",
    status: "ACTIVE",
    summary: "Privacy-first AI writing auditor for better tone, clarity, readability, and inclusivity.",
    detail:
      "A browser-based writing assistant that helps refine language directly where people write, with a focus on useful feedback and privacy-conscious workflows.",
    flow: ["Write", "Tone Analysis", "Actionable Feedback", "Refine"],
    repo: "https://github.com/Wydoinn/VibeGuard",
    liveUrl: "https://vibeguarddd.vercel.app/",
  },
  {
    pid: "02",
    name: "Echoes",
    status: "ACTIVE",
    summary: "AI-powered reflections and artistic visualizations for emotional experiences.",
    detail:
      "Transforms written reflections into personalized visual and emotional artifacts, combining a gentle journaling ritual with generative AI expression.",
    flow: ["Reflection", "Emotion Analysis", "Generative Visual", "Personal Artifact"],
    repo: "https://github.com/Wydoinn/Echoes",
    liveUrl: "https://echoesss.vercel.app/",
  },
  {
    pid: "03",
    name: "TalentOS",
    status: "STABLE",
    summary:
      "AI recruitment platform covering onboarding, assessment, screening, resume intelligence, and anti-spoofing - local-first end to end.",
    detail:
      "Designed and built an AI recruitment platform for onboarding, assessment, and screening workflows. It includes ATS-style candidate scoring and ranking, plus identity verification and facial-liveness detection to help prevent spoofing during remote assessments.",
    flow: ["Onboarding", "Assessment", "Screening", "Liveness Verification", "Scoring & Ranking"],
    repo: "https://github.com/Wydoinn/TalentOS",
  },
  {
    pid: "04",
    name: "TeleICU Monitoring System",
    status: "STABLE",
    summary:
      "Real-time video monitoring that helps one intensivist supervise multiple ICU patients at once.",
    detail:
      "Combines YOLOv10 detection with Deep SORT tracking for real-time video-based monitoring, improving visibility and care-team efficiency.",
    flow: ["Video Feed", "YOLOv10 Detection", "Deep SORT Tracking", "Real-Time Visibility"],
    repo: "https://github.com/Wydoinn/TeleICU-Monitoring-System",
  },
  {
    pid: "05",
    name: "Traffic Vision",
    status: "STABLE",
    summary: "Real-time YOLOv8 vehicle detection driving live traffic-signal optimization.",
    detail:
      "Real-time vehicle detection, counting, and flow analysis feeding a live dashboard, used to drive signal-timing optimization end to end from camera feed to insight.",
    flow: ["Live Video", "Object Detection", "Traffic Analysis", "Signal Optimization"],
    repo: "https://github.com/Wydoinn/Traffic-Vision",
  },
  {
    pid: "06",
    name: "Predictive Maintenance System",
    status: "STABLE",
    summary: "Reproducible MLOps pipeline for equipment-failure prediction, with tracked experiments and containerized deployment.",
    detail:
      "Uses the AI4I 2020 predictive-maintenance dataset in a reproducible pipeline with MLflow experiment tracking and Docker-based deployment.",
    flow: ["Raw Data", "Preprocessing", "Model Training", "Evaluation", "Monitoring & Retraining"],
    repo: "https://github.com/Wydoinn/Predictive-Maintenance-System",
  },
  {
    pid: "07",
    name: "ViT-B/16 on CIFAR-100",
    status: "STABLE",
    summary: "Vision Transformer reproduced from scratch, 85.52% test accuracy.",
    detail:
      "Full reproduction of ViT-B/16 using PyTorch + timm, with ImageNet pretraining, cosine LR schedule, and AdamW. Includes training-curve analysis, attention-map visualization, and an error breakdown - research rigor over just a training script.",
    flow: ["ImageNet Pretraining", "CIFAR-100 Fine-Tuning", "Attention Analysis", "Error Breakdown"],
    repo: "https://github.com/Wydoinn/ViT-Cifar100-Reproduction",
  },
];

export const stackGroups: { label: string; items: string[] }[] = [
  {
    label: "genai / llm",
    items: ["LangChain", "LangGraph", "RAG", "AI Agents", "Transformers", "Embeddings", "Chroma", "Pinecone"],
  },
  {
    label: "ml & computer vision",
    items: ["PyTorch", "Ultralytics YOLO", "OpenCV", "Scikit-Learn", "Hugging Face", "TensorFlow", "NumPy", "Pandas", "Matplotlib"],
  },
  {
    label: "data & backend",
    items: ["Python", "FastAPI", "PostgreSQL", "MongoDB", "SQL", "Neo4j"],
  },
  {
    label: "engineering & infrastructure",
    items: ["Docker", "Git", "GitHub", "MLflow", "GCP", "AWS", "Kubernetes"],
  },
];

export const pipeline = [
  {
    id: "signals",
    number: "01",
    eyebrow: "observe",
    label: "real-world signals",
    detail: "Video, documents, operational data, and human context.",
    tools: ["OpenCV", "Python"],
  },
  {
    id: "understand",
    number: "02",
    eyebrow: "understand",
    label: "model intelligence",
    detail: "ML, deep-learning, vision, embedding, and retrieval models matched to the problem.",
    tools: ["PyTorch", "YOLO"],
  },
  {
    id: "reason",
    number: "03",
    eyebrow: "reason",
    label: "evaluated decisions",
    detail: "Predictions, detection, and RAG workflows turn evidence into reliable next steps.",
    tools: ["Scikit-Learn", "LangChain"],
  },
  {
    id: "orchestrate",
    number: "04",
    eyebrow: "orchestrate",
    label: "workflows people use",
    detail: "APIs, review loops, and product logic make it actionable.",
    tools: ["FastAPI", "PostgreSQL"],
  },
  {
    id: "ship",
    number: "05",
    eyebrow: "ship & learn",
    label: "reliable delivery",
    detail: "Deployed, monitored systems that keep improving in practice.",
    tools: ["GCP", "MLflow"],
  },
];
