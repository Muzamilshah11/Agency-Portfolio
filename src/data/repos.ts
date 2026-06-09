export interface Repo {
  name: string
  description: string
  path: string
  tech: string[]
}

export const REPOS_BY_CATEGORY = {
  backend: {
    title: "Backend / Python",
    description: "Python microservices, AI agents, chatbots, and API projects",
    icon: "Server",
    repos: [
      { name: "Agentic World AI", description: "Multi-agent AI system with Chainlit interface and triage workflow", path: "backend/projects/agentic-world-ai", tech: ["Python", "LangGraph", "Chainlit"] },
      { name: "PPS Exam Agent", description: "Subject-specific AI tutors with triage workflow for exam preparation", path: "backend/projects/pps-exam-agent", tech: ["Python", "AI", "RAG"] },
      { name: "PPS Exam Agent (Old)", description: "Earlier version of the PPS exam preparation agent", path: "backend/projects/pps-exam-agent-old", tech: ["Python"] },
      { name: "Agentic Tutor", description: "AI-powered tutoring system with adaptive learning", path: "backend/projects/agentic-tutor", tech: ["Python", "AI"] },
      { name: "Chatbot Chainlit", description: "Conversational chatbot built with Chainlit framework", path: "backend/projects/chatbot-chainlit", tech: ["Python", "Chainlit"] },
      { name: "Chatbot Memory", description: "Chatbot with persistent conversation memory", path: "backend/projects/chatbot-memory", tech: ["Python", "Memory"] },
      { name: "Hello Chainlit", description: "Getting started with Chainlit chatbot framework", path: "backend/projects/hello-chainlit", tech: ["Python", "Chainlit"] },
      { name: "FastAPI", description: "FastAPI web service project", path: "backend/projects/fast-api", tech: ["Python", "FastAPI"] },
      { name: "FastAPI Pydantic", description: "FastAPI with Pydantic validation patterns", path: "backend/projects/fastapi-pydantic", tech: ["Python", "FastAPI", "Pydantic"] },
      { name: "OpenAI Agent SDK", description: "Agent implementations using OpenAI Agent SDK", path: "backend/projects/openai-agent-sdk", tech: ["Python", "OpenAI", "Agents"] },
      { name: "MultiCrew Main", description: "Multi-crew AI agent orchestration system", path: "backend/projects/multicrew-main", tech: ["Python", "CrewAI"] },
      { name: "Multi Crews Agent Pro", description: "Advanced multi-crew agent coordination", path: "backend/projects/multi-crews-agent-pro", tech: ["Python", "CrewAI"] },
      { name: "Multi Agent", description: "Multi-agent coordination and communication", path: "backend/projects/multi-agent", tech: ["Python", "Agents"] },
      { name: "LLM2 MultiAgent", description: "LLM-powered multi-agent system", path: "backend/projects/llm2-multiagent", tech: ["Python", "LLM", "Agents"] },
      { name: "RagCrew", description: "RAG pipeline with CrewAI orchestration", path: "backend/projects/ragcrew", tech: ["Python", "RAG", "CrewAI"] },
      { name: "LiteLLM Project", description: "Lightweight LLM integration and management", path: "backend/projects/litellmproject", tech: ["Python", "LiteLLM"] },
      { name: "Fundamental of Python", description: "Core Python programming concepts and exercises", path: "backend/projects/fundamental-of-python", tech: ["Python"] },
      { name: "Python Advanced Topics", description: "Advanced Python programming patterns", path: "backend/projects/python-advance-topic", tech: ["Python"] },
      { name: "DataClass Decorator", description: "Python dataclass decorator usage patterns", path: "backend/projects/dataclass-decorator-using", tech: ["Python"] },
      { name: "Demoanas", description: "Demo Python application", path: "backend/projects/demoanas", tech: ["Python"] },
    ] as Repo[],
  },
  frontend: {
    title: "Frontend / Web",
    description: "TypeScript apps, Next.js sites, e-commerce, and web UI projects",
    icon: "Monitor",
    repos: [
      { name: "LuxeCarry", description: "Premium e-commerce store with Next.js, auth, and admin panel", path: "frontend/projects/luxecarry", tech: ["Next.js", "TypeScript", "Prisma"] },
      { name: "Smart Distribution System", description: "Multi-tenant SaaS for distribution management with billing", path: "frontend/projects/smart-distribution", tech: ["Next.js", "TypeScript", "Prisma"] },
      { name: "TodoApp PIAIC", description: "Full-stack todo app with FastAPI backend and Next.js frontend", path: "frontend/projects/todoapp-piaic", tech: ["Next.js", "FastAPI", "TypeScript"] },
      { name: "Agentic Research Book", description: "Docusaurus-based research book on agentic AI development", path: "frontend/projects/agentic-research-book", tech: ["TypeScript", "Docusaurus"] },
      { name: "PIAIC Q1 Assignment", description: "TypeScript assignments from PIAIC Quarter 1", path: "frontend/projects/piaic-q1-assignment", tech: ["TypeScript"] },
      { name: "Washing Powder", description: "Brand website for Puhtoon washing powder with multi-language", path: "frontend/projects/washing-powder", tech: ["React", "Vite", "Tailwind"] },
      { name: "Upwork Clone", description: "Upwork landing page clone with responsive design", path: "frontend/projects/upwork-clone", tech: ["HTML", "CSS"] },
      { name: "DALL-E Clone", description: "DALL-E inspired image gallery landing page", path: "frontend/projects/dall-e", tech: ["HTML", "CSS"] },
      { name: "YouTube UI Clone", description: "YouTube interface clone with responsive layout", path: "frontend/projects/youtube-ui-clone", tech: ["HTML", "CSS"] },
      { name: "Peshawar Chatbox", description: "Chatbox section UI for Peshawar-related content", path: "frontend/projects/peshawar-chatbox", tech: ["HTML", "CSS"] },
      { name: "Demo CV", description: "Personal CV/portfolio webpage", path: "frontend/projects/democv", tech: ["HTML", "CSS"] },
      { name: "Age Finder App", description: "Age calculation web tool", path: "frontend/projects/age-finder-app", tech: ["HTML", "JavaScript"] },
      { name: "Yard Converter", description: "Yard measurement conversion tool", path: "frontend/projects/yard-converter", tech: ["HTML", "JavaScript"] },
      { name: "Grade Checking App", description: "Grade calculation and checking tool", path: "frontend/projects/grade-checking-app", tech: ["HTML", "JavaScript", "CSS"] },
      { name: "Temp Yard Marla App", description: "Temperature, Yard, and Marla conversion tools", path: "frontend/projects/temp-yard-marla-app", tech: ["HTML", "JavaScript"] },
      { name: "Temperature App", description: "Temperature unit converter", path: "frontend/projects/temperature-app", tech: ["HTML", "CSS"] },
      { name: "G-AI Chatbot", description: "Gemini-powered AI chatbot with Node.js backend", path: "frontend/projects/g-ai-chatbot", tech: ["JavaScript", "Node.js", "AI"] },
      { name: "Puhtoon", description: "Puhtoon washing powder official website", path: "frontend/projects/puhtoon", tech: ["HTML", "CSS"] },
      { name: "Learn SmartChatbot JS", description: "Dialogflow and Teachable Machine chatbot tutorial", path: "frontend/projects/learn-smartchatbot-js", tech: ["JavaScript", "Dialogflow"] },
    ] as Repo[],
  },
  learning: {
    title: "Learning / Misc",
    description: "Coursework, experiments, documentation, and learning projects",
    icon: "BookOpen",
    repos: [
      { name: "JavaScript Book Practical", description: "Hands-on JavaScript exercises and examples", path: "docs/learning/javascript-book-practical", tech: ["JavaScript"] },
      { name: "Sir Nasir Hussain", description: "Classwork and exercises from Sir Nasir Hussain's course", path: "docs/learning/sir-nasir-hussain", tech: ["JavaScript"] },
      { name: "Projects Teachable Machine", description: "Teachable Machine projects using TensorFlow.js", path: "docs/learning/projects-teachable-machine", tech: ["TensorFlow", "JavaScript"] },
      { name: "Teachable Machine", description: "Machine learning experiments with Teachable Machine", path: "docs/learning/teachable-machine", tech: ["ML", "TensorFlow"] },
      { name: "MongoDB Files", description: "MongoDB database shortcuts and reference", path: "docs/learning/mongodb-files", tech: ["MongoDB", "Database"] },
      { name: "Portfolio App", description: "Personal portfolio application", path: "docs/learning/portfolioapp", tech: ["PowerShell"] },
      { name: "Sec Project", description: "Security-related project experiments", path: "docs/learning/sec-project", tech: ["PowerShell"] },
      { name: "Multi Crews Agents Project", description: "Multi-crew agent coordination experiments", path: "docs/learning/multi-crews-agents-project", tech: ["Python", "Agents"] },
    ] as Repo[],
  },
} as const

export type RepoCategory = keyof typeof REPOS_BY_CATEGORY

export const REPO_NAV_ITEMS = [
  { label: "Backend", href: "/repos#backend", category: "backend" as RepoCategory },
  { label: "Frontend", href: "/repos#frontend", category: "frontend" as RepoCategory },
  { label: "Learning", href: "/repos#learning", category: "learning" as RepoCategory },
] as const
