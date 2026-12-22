// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update site content. Nothing else needed.
// ─────────────────────────────────────────────────────────────

export const siteUrl = "https://santhoshhh.vercel.app";

export const profile = {
  name: "Santhosh",
  role: "AI Engineer",
  location: "Chennai, Tamil Nadu, India",
  tagline:
    "I work across machine learning and deep learning, from computer vision to large language models and AI agents.",
  email: "santhoshs1881@gmail.com",
  github: "https://github.com/Wydoinn",
  kaggle: "https://www.kaggle.com/wydoinn",
  x: "https://x.com/Wydoinn_",
  resumeUrl: "/Resume.pdf",
  status: "Open to work",
};

interface ProjectCardData {
  name: string;
  summary: string;
  repo: string;
  image: string;
  liveUrl?: string;
}

export const currentProject: ProjectCardData = {
  name: "Chennai Unfolded",
  summary: "A city guide in English and Tamil. Explore Chennai through historic maps, neighbourhood walks and live events.",
  repo: "https://github.com/Wydoinn/Chennai-Unfolded",
  image: "/chennai.webp",
  liveUrl: "", // Add the public demo URL here when it launches.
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
  relationship: string;
  excerpt: string;
  paragraphs: string[];
}

export const testimonials: Testimonial[] = [
  {
    name: "Niraj Mani",
    role: "Engineering & Utilities",
    company: "ITC Limited",
    profileUrl: "https://www.linkedin.com/in/nirrajmani/",
    companyUrl: "https://www.linkedin.com/company/itc-limited/posts/?feedView=all",
    date: "February 20, 2025",
    relationship: "Client",
    excerpt: "His determination and problem-solving abilities were essential in connecting our AI model (trained on YOLO) to its practical application.",
    paragraphs: [
      "In 2023, we set out to create an innovative AI-driven inventory management system designed to monitor inventory levels using vision-based detection. This project was experimental and required significant effort in training AI models and programming in Python to accurately extract data from the system.",
      "At first, we encountered some challenges, including the departure of a team member due to time constraints. It was difficult to find the right talent—until I discovered Mr. Santhosh, a committed computer science student, on LinkedIn.",
      "Despite his college responsibilities, Santhosh embraced this challenge with remarkable enthusiasm. He dedicated countless hours after class, sought advice from his peers and professors whenever necessary, and remained persistent. His determination and problem-solving abilities were essential in connecting our AI model (trained on YOLO) to its practical application.",
      "Thanks to his hard work, we made a significant breakthrough—something that has yet to be implemented anywhere in India. His contributions to tailoring the Python programming to meet our specific needs were transformative.",
      "I wish Mr. Santhosh all the best in his future pursuits. With his dedication and skills, I am confident he will accomplish great things in the field of AI!",
    ],
  },
];

export interface Project extends ProjectCardData {
  detail: string;
  flow: string[];
  category: string;
}

export const projects: Project[] = [
  {
    name: "BunChat",
    image: "/projects/bunchat.webp",
    category: "Real-time chat",
    summary: "Private chat rooms that disappear.",
    detail: "Guests join by link without an account. Bun keeps messages in server memory and discards them when the room closes.",
    flow: ["Create room", "Share invite", "Chat over WebSockets", "Close room"],
    repo: "https://github.com/Wydoinn/BunChat",
    liveUrl: "https://app.bunchat.qd.je/",
  },
  {
    name: "VibeGuard",
    image: "/projects/vibeguard.webp",
    category: "Writing assistant",
    summary: "AI feedback on tone and clarity.",
    detail:
      "VibeGuard reviews drafts in the browser and suggests edits for tone, readability and inclusive language.",
    flow: ["Write", "Tone Analysis", "Actionable Feedback", "Refine"],
    repo: "https://github.com/Wydoinn/VibeGuard",
    liveUrl: "https://vibeguarddd.vercel.app/",
  },
  {
    name: "Echoes",
    image: "/projects/echoes.webp",
    category: "Generative AI",
    summary: "Journal entries turned into art.",
    detail:
      "Echoes turns a journal entry into a written reflection and an illustration inspired by the mood of the entry.",
    flow: ["Reflection", "Emotion Analysis", "Generative Visual", "Personal Artifact"],
    repo: "https://github.com/Wydoinn/Echoes",
    liveUrl: "https://echoesss.vercel.app/",
  },
  {
    name: "TalentOS",
    image: "/projects/talentos.webp",
    category: "Recruitment",
    summary: "Résumé screening and identity checks.",
    detail:
      "TalentOS ranks résumés against job criteria and uses facial liveness checks to verify candidates during remote assessments.",
    flow: ["Onboarding", "Assessment", "Screening", "Liveness Verification", "Scoring & Ranking"],
    repo: "https://github.com/Wydoinn/TalentOS",
  },
  {
    name: "TeleICU Monitoring System",
    image: "/projects/teleicu.webp",
    category: "Computer vision",
    summary: "Live video tracking for ICU teams.",
    detail:
      "The system combines YOLOv10 detection and Deep SORT tracking so a clinician can monitor multiple ICU video feeds in real time.",
    flow: ["Video Feed", "YOLOv10 Detection", "Deep SORT Tracking", "Real-Time Visibility"],
    repo: "https://github.com/Wydoinn/TeleICU-Monitoring-System",
  },
  {
    name: "Traffic Vision",
    image: "/projects/traffic.webp",
    category: "Computer vision",
    summary: "Traffic signals guided by vehicle counts.",
    detail:
      "Traffic Vision counts vehicles in live camera feeds with YOLOv8 and uses the traffic flow to adjust signal timings.",
    flow: ["Live Video", "Object Detection", "Traffic Analysis", "Signal Optimization"],
    repo: "https://github.com/Wydoinn/Traffic-Vision",
  },
  {
    name: "Predictive Maintenance System",
    image: "/projects/maintenance.webp",
    category: "MLOps",
    summary: "Machine learning for failure prediction.",
    detail:
      "Uses the AI4I 2020 predictive-maintenance dataset in a reproducible pipeline with MLflow experiment tracking and Docker-based deployment.",
    flow: ["Raw Data", "Preprocessing", "Model Training", "Evaluation", "Monitoring & Retraining"],
    repo: "https://github.com/Wydoinn/Predictive-Maintenance-System",
  },
  {
    name: "ViT-B/16 on CIFAR-100",
    image: "/projects/vit.webp",
    category: "Deep learning",
    summary: "85.52% accuracy on CIFAR-100.",
    detail:
      "I fine-tuned an ImageNet-pretrained ViT-B/16 on CIFAR-100 with PyTorch and timm, then examined attention maps and classification errors.",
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
