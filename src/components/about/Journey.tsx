'use client';

import { motion } from 'framer-motion';
import { Rocket, Target, Lightbulb, Heart } from 'lucide-react';
import Card from '../ui/Card';

const journeyPoints = [
  {
    icon: Rocket,
    title: 'The Beginning',
    description: 'Started my journey in software development over 10 years ago, fascinated by how code could solve real-world problems.',
  },
  {
    icon: Target,
    title: 'Specialized in Fintech',
    description: 'Deep-dived into the BFSI domain, building enterprise-grade applications that handle millions of transactions.',
  },
  {
    icon: Lightbulb,
    title: 'AI Innovation',
    description: 'Embraced the AI revolution, building intelligent agents with RAG, LLMs, and cutting-edge machine learning techniques.',
  },
  {
    icon: Heart,
    title: 'Beyond Code',
    description: 'Teaching English to kids and sharing Champak stories, because technology should serve humanity.',
  },
];

export default function Journey() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {journeyPoints.map((point, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          viewport={{ once: true }}
        >
          <Card hover={false} className="h-full">
            <point.icon className="w-10 h-10 text-blue-400 mb-4" />
            <h3 className="text-xl font-bold mb-2">{point.title}</h3>
            <p className="text-slate-300">{point.description}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

