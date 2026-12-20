import type { Roadmap } from "@/types/roadmap";

export const comingSoon: Roadmap[] = [
  {
    slug: "system-design",
    title: "System Design",
    description:
      "Scalability, load balancing, caching, queues and how to design large systems.",
    icon: "layers",
    status: "soon",
    planned: [
      "Scalability",
      "Load balancing",
      "Caching",
      "Message queues",
      "CAP theorem",
    ],
  },
  {
    slug: "frontend",
    title: "Frontend Engineering",
    description:
      "HTML, CSS, JavaScript, frameworks, performance and accessibility.",
    icon: "window",
    status: "soon",
    planned: [
      "HTML and CSS",
      "JavaScript",
      "React",
      "Performance",
      "Accessibility",
    ],
  },
  {
    slug: "backend",
    title: "Backend Engineering",
    description: "APIs, authentication, services, testing and deployment.",
    icon: "server",
    status: "soon",
    planned: ["REST and GraphQL", "Auth", "Testing", "Queues", "Deployment"],
  },
  {
    slug: "ai-engineering",
    title: "AI Engineering",
    description:
      "LLMs, prompting, retrieval, agents, evaluation and shipping AI features.",
    icon: "ai",
    status: "soon",
    planned: [
      "LLM basics",
      "Prompting",
      "RAG",
      "Agents and tools",
      "Evaluation",
    ],
  },
  {
    slug: "databases",
    title: "Databases",
    description:
      "SQL, modelling, indexing, transactions and when to pick NoSQL.",
    icon: "database",
    status: "soon",
    planned: ["SQL", "Normalization", "Indexes", "Transactions", "NoSQL"],
  },
];
