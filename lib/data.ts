// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update site content. Nothing else needed.
// ─────────────────────────────────────────────────────────────

export const siteUrl = "https://santhoshhh.vercel.app";

export const profile = {
  name: "Santhosh",
  role: "AI Engineer",
  location: "Chennai, Tamil Nadu, India",
  tagline:
    "I build AI systems for computer vision, document search and generative applications.",
  email: "santhoshs1881@gmail.com",
  github: "https://github.com/Wydoinn",
  kaggle: "https://www.kaggle.com/wydoinn",
  x: "https://x.com/Wydoinn_",
  resumeUrl: "/Resume.pdf",
  status: "Open to work",
};

export const currentProject = {
  name: "Chennai Unfolded",
  summary: "A city guide in English and Tamil. Explore Chennai through historic maps, neighbourhood walks and live events.",
  repo: "https://github.com/Wydoinn/Chennai-Unfolded",
  image: "/chennai.webp",
};

export const experience = {
  role: "AI Apprentice",
  company: "CGI Information Systems and Management Consultants",
  period: "Jan 2026 - Present",
  highlights: [
    "Built tools for project governance, candidate screening and document analysis using FastAPI, LangChain and LangGraph.",
    "Designed retrieval pipelines that use embeddings and vector databases to find relevant documents for language models.",
    "Deployed models and applications on Google Cloud with Vertex AI.",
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

export interface Project {
  name: string;
  summary: string;
  detail: string;
  flow: string[];
  repo: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    name: "BunChat",
    summary: "Temporary chat rooms for text, photos and voice notes.",
    detail: "Guests join by link without an account. Bun keeps messages in server memory and discards them when the room closes.",
    flow: ["Create room", "Share invite", "Chat over WebSockets", "Close room"],
    repo: "https://github.com/Wydoinn/BunChat",
    liveUrl: "https://app.bunchat.qd.je/",
  },
  {
    name: "VibeGuard",
    summary: "Privacy-first AI writing auditor for better tone, clarity, readability, and inclusivity.",
    detail:
      "A browser-based writing assistant that helps refine language directly where people write, with a focus on useful feedback and privacy-conscious workflows.",
    flow: ["Write", "Tone Analysis", "Actionable Feedback", "Refine"],
    repo: "https://github.com/Wydoinn/VibeGuard",
    liveUrl: "https://vibeguarddd.vercel.app/",
  },
  {
    name: "Echoes",
    summary: "AI-powered reflections and artistic visualizations for emotional experiences.",
    detail:
      "Transforms written reflections into personalized visual and emotional artifacts, combining a gentle journaling ritual with generative AI expression.",
    flow: ["Reflection", "Emotion Analysis", "Generative Visual", "Personal Artifact"],
    repo: "https://github.com/Wydoinn/Echoes",
    liveUrl: "https://echoesss.vercel.app/",
  },
  {
    name: "TalentOS",
    summary:
      "Local hiring software for résumé screening, assessments and identity checks.",
    detail:
      "Designed and built an AI recruitment platform for onboarding, assessment, and screening workflows. It includes ATS-style candidate scoring and ranking, plus identity verification and facial-liveness detection to help prevent spoofing during remote assessments.",
    flow: ["Onboarding", "Assessment", "Screening", "Liveness Verification", "Scoring & Ranking"],
    repo: "https://github.com/Wydoinn/TalentOS",
  },
  {
    name: "TeleICU Monitoring System",
    summary:
      "Real-time video monitoring that helps one intensivist supervise multiple ICU patients at once.",
    detail:
      "Combines YOLOv10 detection with Deep SORT tracking for real-time video-based monitoring, improving visibility and care-team efficiency.",
    flow: ["Video Feed", "YOLOv10 Detection", "Deep SORT Tracking", "Real-Time Visibility"],
    repo: "https://github.com/Wydoinn/TeleICU-Monitoring-System",
  },
  {
    name: "Traffic Vision",
    summary: "Real-time YOLOv8 vehicle detection driving live traffic-signal optimization.",
    detail:
      "Real-time vehicle detection, counting, and flow analysis feeding a live dashboard, used to drive signal-timing optimization end to end from camera feed to insight.",
    flow: ["Live Video", "Object Detection", "Traffic Analysis", "Signal Optimization"],
    repo: "https://github.com/Wydoinn/Traffic-Vision",
  },
  {
    name: "Predictive Maintenance System",
    summary: "Reproducible MLOps pipeline for equipment-failure prediction, with tracked experiments and containerized deployment.",
    detail:
      "Uses the AI4I 2020 predictive-maintenance dataset in a reproducible pipeline with MLflow experiment tracking and Docker-based deployment.",
    flow: ["Raw Data", "Preprocessing", "Model Training", "Evaluation", "Monitoring & Retraining"],
    repo: "https://github.com/Wydoinn/Predictive-Maintenance-System",
  },
  {
    name: "ViT-B/16 on CIFAR-100",
    summary: "A Vision Transformer fine-tuned to 85.52% test accuracy.",
    detail:
      "Full reproduction of ViT-B/16 using PyTorch + timm, with ImageNet pretraining, cosine LR schedule, and AdamW. Includes training-curve analysis, attention-map visualization, and an error breakdown.",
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
