import { Service } from '@/types';

export const services: Service[] = [
  {
    id: '1',
    title: 'Settlement-as-a-Service API',
    description: 'Enterprise-grade settlement infrastructure for fintech companies',
    features: [
      'Multi-currency transaction processing',
      'Automated reconciliation & reporting',
      'Real-time settlement tracking',
      'Compliance & audit trails',
      'High-availability architecture',
      'RESTful & GraphQL APIs'
    ],
    icon: 'DollarSign',
    price: 'Custom'
  },
  {
    id: '2',
    title: 'AI Agent Development',
    description: 'Custom AI agents powered by RAG, LLMs, and advanced ML models',
    features: [
      'Retrieval-Augmented Generation (RAG)',
      'Custom LLM fine-tuning',
      'Multi-agent orchestration',
      'Knowledge base integration',
      'Streaming responses',
      'Production deployment'
    ],
    icon: 'Brain',
    price: 'From $5,000'
  },
  {
    id: '3',
    title: 'Full-Stack Development',
    description: 'Enterprise-grade web applications with modern tech stack',
    features: [
      'React & Next.js applications',
      'Node.js & Java Spring Boot backends',
      'PostgreSQL & MongoDB databases',
      'AWS cloud infrastructure',
      'CI/CD pipeline setup',
      'Performance optimization'
    ],
    icon: 'Code',
    price: 'From $3,000'
  },
  {
    id: '4',
    title: 'Technical Leadership & Consulting',
    description: 'Architecture design and team leadership for complex projects',
    features: [
      'Solution architecture design',
      'Technical roadmap planning',
      'Team mentoring & training',
      'Code review & quality assurance',
      'Performance audits',
      'Technology stack recommendations'
    ],
    icon: 'Users',
    price: 'Hourly'
  }
];

