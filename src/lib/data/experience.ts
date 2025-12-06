import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Senior Software Engineer & Technical Lead',
    company: 'Leading Fintech Company',
    location: 'Remote',
    period: '2020 - Present',
    description: 'Leading engineering teams in developing Settlement-as-a-Service platforms and AI-powered financial solutions',
    technologies: ['React', 'Node.js', 'Java Spring Boot', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
    achievements: [
      'Architected and led development of Settlement-as-a-Service API processing $50M+ monthly transactions',
      'Built AI agents for automated financial reconciliation reducing manual work by 80%',
      'Led team of 8 engineers across 3 product lines',
      'Reduced system latency by 60% through microservices optimization'
    ]
  },
  {
    id: '2',
    title: 'Full-Stack Developer',
    company: 'Enterprise Banking Solutions',
    location: 'Bangalore, India',
    period: '2017 - 2020',
    description: 'Developed enterprise-grade banking applications serving 2M+ users',
    technologies: ['JavaScript', 'React', 'Java', 'Spring Boot', 'Oracle DB', 'Redis'],
    achievements: [
      'Developed real-time payment processing system handling 10K+ TPS',
      'Implemented microservices architecture for core banking modules',
      'Optimized database queries reducing load time by 70%',
      'Mentored junior developers and conducted code reviews'
    ]
  },
  {
    id: '3',
    title: 'Software Engineer',
    company: 'Financial Services Corp',
    location: 'India',
    period: '2014 - 2017',
    description: 'Built financial management systems and customer-facing applications',
    technologies: ['JavaScript', 'Angular', 'Node.js', 'MongoDB', 'Express'],
    achievements: [
      'Developed customer portal used by 500K+ users',
      'Integrated payment gateways (Stripe, Razorpay)',
      'Implemented automated testing increasing code coverage to 85%',
      'Reduced production bugs by 40% through quality improvements'
    ]
  }
];

