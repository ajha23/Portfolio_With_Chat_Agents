import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI Financial Assistant',
    description: 'RAG-powered AI agent for financial advisory and portfolio management',
    longDescription: 'Built an intelligent financial assistant using RAG architecture, LLMs, and custom AI agents. The system provides personalized investment advice, portfolio analysis, and real-time market insights.',
    technologies: ['Python', 'LangChain', 'OpenAI', 'Pinecone', 'FastAPI', 'React'],
    category: 'ai',
    featured: true,
    github: 'https://github.com/example/ai-financial-assistant'
  },
  {
    id: '2',
    title: 'Settlement-as-a-Service Platform',
    description: 'Enterprise-grade settlement API for fintech companies',
    longDescription: 'Comprehensive settlement infrastructure handling multi-currency transactions, reconciliation, and reporting. Built with high-availability architecture processing millions of transactions monthly.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Redis', 'AWS'],
    category: 'fintech',
    featured: true,
    link: 'https://settlement-platform.example.com'
  },
  {
    id: '3',
    title: 'Real-time Payment Processing System',
    description: 'High-throughput payment gateway with instant settlement',
    longDescription: 'Microservices-based payment processing system supporting UPI, cards, and net banking. Handles 10,000+ transactions per second with 99.99% uptime.',
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    category: 'fintech',
    featured: true
  },
  {
    id: '4',
    title: 'AI Content Generation Engine',
    description: 'Multi-model AI system for automated content creation',
    longDescription: 'Built an AI engine integrating GPT-4, DALL-E, and custom models for generating marketing content, social media posts, and product descriptions at scale.',
    technologies: ['Python', 'OpenAI', 'Stable Diffusion', 'FastAPI', 'MongoDB'],
    category: 'ai',
    featured: false
  },
  {
    id: '5',
    title: 'Enterprise CRM Platform',
    description: 'Custom CRM solution for banking sector',
    longDescription: 'Full-featured CRM platform with customer lifecycle management, analytics dashboard, and automated workflows. Serves 100+ banking professionals.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'TailwindCSS'],
    category: 'enterprise',
    featured: false
  }
];

