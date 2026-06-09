export const OWNER = {
  name: "Muzamil Shah",
  shortName: "Muzamil",
  title: "AI Full-Stack Architect & Agentic AI Researcher",
  shortTitle: "AI Architect",
  tagline: "Building intelligent systems that think, learn, and act.",
  bio: "AI Full-Stack Architect with deep expertise in agentic systems, generative AI, and ML/DL research. I design and ship production-grade intelligent systems — from multi-agent LangGraph workflows to RAG pipelines and end-to-end ML platforms.",
  email: "contact@expertmind.os",
  phone: "+92 300 0000000",
  location: {
    city: "Islamabad",
    country: "Pakistan",
    countryCode: "PK",
  },
  avatarUrl: "/images/avatar.jpg",
  social: {
    github: "https://github.com/muzammil-shah",
    linkedin: "https://linkedin.com/in/muzammil-shah",
    twitter: "https://twitter.com/muzammil_shah",
    youtube: "https://youtube.com/@muzammil-shah",
    scholar: "https://scholar.google.com/citations?user=PLACEHOLDER",
    email: "mailto:contact@expertmind.os",
  },
  resumeUrl: "/api/resume-pdf",
} as const;

export const EDUCATION = [
  {
    id: "edu-1",
    degree: "MS Computer Science",
    field: "Computer Science",
    institution: "Bacha Khan University Charsadda (BKUC)",
    location: "Charsadda, Pakistan",
    startYear: 2025,
    endYear: 2027,
    isCurrent: true,
    description: "Currently enrolled. Advancing expertise in computer science with focus on AI and modern computing paradigms.",
    highlights: [
      "Session 2025-2027",
      "Advancing knowledge in AI, distributed systems, and software engineering",
    ],
  },
  {
    id: "edu-2",
    degree: "BS Information Technology",
    field: "Information Technology",
    institution: "The University of Agriculture Peshawar (IBMS)",
    location: "Peshawar, Pakistan",
    startYear: 2013,
    endYear: 2017,
    isCurrent: false,
    description: "Completed BS Information Technology from Institute of Business Management Sciences (IBMS).",
    highlights: [
      "Session 2013-2017",
      "Foundation in IT, programming, and business management sciences",
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    id: "exp-1",
    title: "AI Solutions Architect (Freelance / Consulting)",
    company: "Independent",
    location: "Remote",
    startDate: "2023-01",
    endDate: null,
    isCurrent: true,
    description:
      "Architect and ship production AI systems for international clients. End-to-end ownership from discovery to deployment.",
    highlights: [
      "Designed LangGraph multi-agent workflows for enterprise support automation (40% resolution lift)",
      "Built RAG pipelines over 10M+ document corpora with pgvector + Gemini embeddings",
      "Reduced inference cost by 60% via prompt caching and request batching",
      "Clients across SaaS, FinTech, EdTech, and HealthTech",
    ],
  },
  {
    id: "exp-2",
    title: "Senior Machine Learning Engineer",
    company: "TechCorp Inc.",
    location: "Hybrid — Islamabad",
    startDate: "2021-08",
    endDate: "2022-12",
    isCurrent: false,
    description:
      "Led ML platform team. Built and operated training, evaluation, and serving infrastructure for production models.",
    highlights: [
      "Migrated batch ETL to streaming (Kafka + Flink) — 12x throughput",
      "Shipped real-time fraud detection model (98.4% precision, 96% recall)",
      "Owned feature store and experiment tracking (MLflow)",
      "Mentored 4 junior engineers",
    ],
  },
  {
    id: "exp-3",
    title: "Machine Learning Engineer",
    company: "DataDreams",
    location: "On-site — Lahore",
    startDate: "2019-07",
    endDate: "2021-07",
    isCurrent: false,
    description:
      "Built computer vision and NLP models for retail analytics. Worked across full ML lifecycle from data collection to deployment.",
    highlights: [
      "Deployed 6 CV models to production (PyTorch + ONNX + Triton)",
      "Built recommendation system that increased engagement by 23%",
      "Pioneered internal A/B testing framework",
    ],
  },
] as const;

export const SKILLS = {
  languages: ["TypeScript", "Python", "Rust", "Go", "SQL"],
  ai: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "Gemini", "OpenAI", "Anthropic", "Hugging Face", "PyTorch", "TensorFlow"],
  backend: ["Next.js", "Node.js", "FastAPI", "Django", "PostgreSQL", "Redis", "Kafka", "gRPC"],
  frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
  infrastructure: ["AWS", "Vercel", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  databases: ["PostgreSQL", "Neon", "Supabase", "MongoDB", "pgvector", "Pinecone"],
  tools: ["Git", "Prisma", "tRPC", "Zod", "Vitest", "Playwright"],
} as const;

export const LANGUAGES = [
  { name: "Urdu", level: "Native", code: "ur", flag: "🇵🇰" },
  { name: "English", level: "Fluent", code: "en", flag: "🇬🇧" },
  { name: "Punjabi", level: "Conversational", code: "pa", flag: "🇵🇰" },
  { name: "Arabic", level: "Reading", code: "ar", flag: "🇸🇦" },
] as const;

export const HOBBIES = [
  { name: "Reading research papers", icon: "BookOpen" },
  { name: "Open-source contribution", icon: "Github" },
  { name: "Mountain hiking", icon: "Mountain" },
  { name: "Writing technical blogs", icon: "PenLine" },
  { name: "Teaching AI workshops", icon: "GraduationCap" },
] as const;

export const PROJECTS = [
  {
    id: "proj-1",
    title: "ExpertMind AI Agent",
    slug: "expertmind-ai-agent",
    description:
      "Multi-agent AI assistant for client support with tool-use, memory, and Urdu Nastaliq response generation.",
    longDescription:
      "Production multi-agent system built on LangGraph. Orchestrates 4 specialized agents (router, researcher, drafter, reviewer) with shared state and a human-in-the-loop reviewer. RAG pipeline over 10K+ pages of policy docs with pgvector and Gemini embeddings.",
    technologies: ["LangGraph", "Next.js", "pgvector", "Gemini", "Turbopack"],
    liveUrl: "https://expertmind.os/expertmind",
    githubUrl: "https://github.com/muzammil-shah/expertmind",
    imageUrl: null,
    featured: true,
    order: 1,
    category: "ai",
  },
  {
    id: "proj-2",
    title: "RAG Knowledge Engine",
    slug: "rag-knowledge-engine",
    description:
      "Drop-in RAG service for enterprise document search. Sub-200ms retrieval over 10M+ vectors.",
    longDescription:
      "Production RAG service with hybrid retrieval (BM25 + dense), re-ranking, and source citation. Handles multiple file types (PDF, DOCX, MD), incremental ingestion, and access control.",
    technologies: ["Python", "FastAPI", "pgvector", "LangChain", "Redis"],
    liveUrl: null,
    githubUrl: "https://github.com/muzammil-shah/rag-engine",
    imageUrl: null,
    featured: true,
    order: 2,
    category: "ai",
  },
  {
    id: "proj-3",
    title: "Fraud Detection Platform",
    slug: "fraud-detection",
    description:
      "Real-time fraud detection system processing 10K+ transactions/sec with 98.4% precision.",
    longDescription:
      "End-to-end ML platform: streaming feature engineering, ensemble model serving (XGBoost + NN), drift detection, and a Streamlit dashboard for analyst review. Deployed on AWS EKS with 99.99% SLO.",
    technologies: ["PyTorch", "XGBoost", "Kafka", "Triton", "Kubernetes"],
    liveUrl: null,
    githubUrl: null,
    imageUrl: null,
    featured: true,
    order: 3,
    category: "ml",
  },
  {
    id: "proj-4",
    title: "Multi-Tenant SaaS Starter",
    slug: "saas-starter",
    description:
      "Open-source Next.js 15 starter with auth, billing, RBAC, audit logs, and a beautiful admin panel.",
    longDescription:
      "Opinionated SaaS starter that handles the boring stuff: multi-tenant data isolation, Clerk auth, Stripe subscriptions, RBAC, audit logging, and a polished admin panel. 1k+ GitHub stars.",
    technologies: ["Next.js", "Prisma", "Clerk", "Stripe", "Tailwind"],
    liveUrl: null,
    githubUrl: "https://github.com/muzammil-shah/saas-starter",
    imageUrl: null,
    featured: false,
    order: 4,
    category: "web",
  },
  {
    id: "proj-5",
    title: "Computer Vision Toolkit",
    slug: "cv-toolkit",
    description:
      "Modular CV pipeline: detection, segmentation, OCR, and tracking. Used in 3 production systems.",
    longDescription:
      "Reusable CV toolkit that wraps state-of-the-art models (YOLOv9, SAM, TrOCR) behind a clean API. Handles batching, video streams, and GPU memory optimization.",
    technologies: ["PyTorch", "ONNX", "CUDA", "OpenCV"],
    liveUrl: null,
    githubUrl: "https://github.com/muzammil-shah/cv-toolkit",
    imageUrl: null,
    featured: false,
    order: 5,
    category: "ml",
  },
  {
    id: "proj-6",
    title: "Realtime Recommendation Engine",
    slug: "realtime-recsys",
    description:
      "Sub-100ms personalized recommendations using collaborative filtering + content-based hybrid.",
    longDescription:
      "Hybrid recommender combining matrix factorization, content embeddings, and session-based signals. A/B tested at scale — 23% engagement lift, 12% revenue lift.",
    technologies: ["Python", "Faiss", "Redis", "Kafka", "Ray"],
    liveUrl: null,
    githubUrl: null,
    imageUrl: null,
    featured: false,
    order: 6,
    category: "ml",
  },
] as const;

export const RESEARCH_PAPERS = [
  {
    id: "paper-1",
    title: "Multi-Agent Reinforcement Learning for Cooperative Task Allocation",
    abstract:
      "We propose a novel multi-agent RL framework for cooperative task allocation in dynamic environments. Our approach achieves 24% higher throughput compared to state-of-the-art baselines.",
    authors: ["Muzamil Shah", "Co-Author A", "Co-Author B"],
    journal: "NeurIPS 2024 Workshop on Agentic AI",
    year: 2024,
    doi: "10.0000/neurips.2024.0001",
    url: "https://arxiv.org/abs/0000.0001",
    fileUrl: "/papers/marl-cooperative-2024.pdf",
    isFeatured: true,
    downloadCount: 1247,
    citationCount: 18,
  },
  {
    id: "paper-2",
    title: "Retrieval-Augmented Generation for Low-Resource Languages: A Case Study in Urdu",
    abstract:
      "We explore effective RAG techniques for Urdu and other low-resource languages. Our pipeline achieves 87% answer relevance on a human-evaluated benchmark.",
    authors: ["Muzamil Shah", "Co-Author C"],
    journal: "ACL 2023 Findings",
    year: 2023,
    doi: "10.0000/acl.2023.0002",
    url: "https://aclanthology.org/0000-0002",
    fileUrl: "/papers/rag-urdu-2023.pdf",
    isFeatured: true,
    downloadCount: 892,
    citationCount: 11,
  },
  {
    id: "paper-3",
    title: "Efficient Inference Strategies for Production LLM Systems",
    abstract:
      "A systematic study of inference optimization techniques (batching, quantization, speculative decoding) for production LLM workloads.",
    authors: ["Muzamil Shah"],
    journal: "MLSys 2023",
    year: 2023,
    doi: "10.0000/mlsys.2023.0003",
    url: "https://arxiv.org/abs/0000.0003",
    fileUrl: "/papers/llm-inference-2023.pdf",
    isFeatured: true,
    downloadCount: 1534,
    citationCount: 24,
  },
  {
    id: "paper-4",
    title: "Federated Learning with Differential Privacy: A Practical Survey",
    abstract:
      "Survey of practical challenges and solutions for federated learning systems with differential privacy guarantees.",
    authors: ["Muzamil Shah", "Co-Author D", "Co-Author E"],
    journal: "IEEE Transactions on Privacy",
    year: 2022,
    doi: "10.0009/tp.2022.0004",
    url: null,
    fileUrl: "/papers/fl-dp-2022.pdf",
    isFeatured: false,
    downloadCount: 423,
    citationCount: 7,
  },
  {
    id: "paper-5",
    title: "A Comparative Study of Modern Object Detection Architectures",
    abstract:
      "Empirical comparison of YOLOv8, RT-DETR, and DINO on industrial defect detection datasets.",
    authors: ["Muzamil Shah"],
    journal: "CVPR Workshop 2022",
    year: 2022,
    doi: "10.0000/cvpr.2022.0005",
    url: "https://openaccess.thecvf.com/0000-0005",
    fileUrl: "/papers/object-detection-2022.pdf",
    isFeatured: false,
    downloadCount: 612,
    citationCount: 9,
  },
] as const;

export const SERVICES = [
  {
    id: "svc-1",
    title: "AI Development",
    slug: "ai-development",
    description:
      "End-to-end AI product development — from data strategy to model training, evaluation, and deployment.",
    icon: "Brain",
    features: ["Custom LLM applications", "RAG pipelines", "Multi-agent systems"],
    order: 1,
  },
  {
    id: "svc-2",
    title: "Agentic Systems",
    slug: "agentic-systems",
    description:
      "Multi-agent AI systems that plan, use tools, and execute complex workflows autonomously.",
    icon: "Bot",
    features: ["LangGraph orchestration", "Tool-use agents", "Human-in-the-loop"],
    order: 2,
  },
  {
    id: "svc-3",
    title: "RAG & Knowledge Engines",
    slug: "rag-knowledge",
    description:
      "Production RAG systems with hybrid retrieval, re-ranking, and source citation.",
    icon: "Database",
    features: ["Hybrid retrieval (BM25 + dense)", "pgvector / Pinecone", "Incremental ingestion"],
    order: 3,
  },
  {
    id: "svc-4",
    title: "ML Consulting",
    slug: "ml-consulting",
    description:
      "Strategy and architecture consulting for ML/AI initiatives. From PoC to production.",
    icon: "Lightbulb",
    features: ["Architecture review", "Build vs buy analysis", "Performance audits"],
    order: 4,
  },
  {
    id: "svc-5",
    title: "Full-Stack Development",
    slug: "fullstack",
    description:
      "Modern web applications with AI baked in. Next.js, TypeScript, end-to-end.",
    icon: "Code2",
    features: ["Next.js + TypeScript", "Prisma + PostgreSQL", "Clerk auth"],
    order: 5,
  },
  {
    id: "svc-6",
    title: "AI Workshops & Training",
    slug: "workshops",
    description:
      "Hands-on training for engineering teams on LLMs, agentic AI, and production ML.",
    icon: "GraduationCap",
    features: ["Team upskilling", "Custom curriculum", "Code-along sessions"],
    order: 6,
  },
] as const;

export const AGENCY = {
  name: "ExpertMind OS",
  founder: "Muzamil Shah",
  tagline: "AI-powered web solutions & automation for modern businesses.",
  description:
    "We build AI chatbots, custom websites, automation systems, and digital solutions that help businesses grow, engage, and scale.",
  email: "contact@expertmind.os",
  social: {
    github: "https://github.com/muzammil-shah",
    linkedin: "https://linkedin.com/in/muzammil-shah",
  },
  serviceCategories: [
    {
      id: "ai-automation",
      name: "AI & Automation",
      description: "Intelligent systems that work for you — 24/7.",
      services: [
        {
          title: "AI Chatbots",
          slug: "ai-chatbots",
          description:
            "Custom AI assistants for customer support, lead generation, and internal operations. Trained on your data, deployed in days.",
          icon: "Bot",
          features: ["Multi-language support", "WhatsApp & web integration", "Knowledge-base RAG", "Human handoff"],
          order: 1,
        },
        {
          title: "Workflow Automation",
          slug: "workflow-automation",
          description:
            "Automate repetitive tasks, integrate tools, and build intelligent pipelines that save hours every day.",
          icon: "Zap",
          features: ["CRM & email automation", "Document processing", "API integrations", "Scheduled pipelines"],
          order: 2,
        },
      ],
    },
    {
      id: "web-development",
      name: "Web Development",
      description: "Modern, fast, and secure websites built with the latest tech.",
      services: [
        {
          title: "Portfolio Websites",
          slug: "portfolio-websites",
          description:
            "Showcase your work with a stunning, fast-loading portfolio that leaves a lasting impression.",
          icon: "User",
          features: ["Custom design", "Animations & interactions", "SEO optimized", "CMS optional"],
          order: 3,
        },
        {
          title: "E-Commerce Websites",
          slug: "ecommerce-websites",
          description:
            "Online stores with secure payments, inventory management, and a seamless shopping experience.",
          icon: "ShoppingCart",
          features: ["Secure payments", "Product catalog", "Order management", "Mobile optimized"],
          order: 4,
        },
        {
          title: "Business Websites",
          slug: "business-websites",
          description:
            "Professional company websites that build trust and drive leads. Complete with CMS and analytics.",
          icon: "Building2",
          features: ["Brand-aligned design", "CMS integration", "Contact forms", "Analytics dashboard"],
          order: 5,
        },
        {
          title: "Blog & Content Platforms",
          slug: "blog-platforms",
          description:
            "Content-rich platforms with powerful publishing tools, SEO, and reader analytics.",
          icon: "FileText",
          features: ["Rich text editor", "Category & tag system", "Newsletter integration", "SEO toolkit"],
          order: 6,
        },
        {
          title: "Custom Web Solutions",
          slug: "custom-web-solutions",
          description:
            "Tailored web applications for unique business needs — from SaaS dashboards to booking systems.",
          icon: "Code2",
          features: ["Full-stack development", "Database design", "Authentication & RBAC", "API development"],
          order: 7,
        },
      ],
    },
    {
      id: "design-performance",
      name: "Design & Performance",
      description: "Pixel-perfect, lightning-fast, and accessible by default.",
      services: [
        {
          title: "Mobile-Friendly Design",
          slug: "mobile-friendly-design",
          description:
            "Responsive, touch-optimized interfaces that look and feel great on every device.",
          icon: "Smartphone",
          features: ["Responsive layout", "Touch interactions", "Accessible markup", "Cross-browser tested"],
          order: 8,
        },
        {
          title: "Secure & Fast Websites",
          slug: "secure-fast-websites",
          description:
            "Optimized for Core Web Vitals, security best practices, and 95+ Lighthouse scores.",
          icon: "Shield",
          features: ["SSL & HTTPS", "XSS/CSRF protection", "Image optimization", "CDN & caching"],
          order: 9,
        },
      ],
    },
  ],
};

export const STATS = {
  yearsOfExperience: 6,
  projectsShipped: 40,
  papersPublished: 5,
  clientsServed: 20,
  citations: 69,
  paperDownloads: 4708,
} as const;

export type ProjectCategory = "ai" | "ml" | "web";
