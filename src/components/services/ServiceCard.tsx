'use client';

import { motion } from 'framer-motion';
import { DollarSign, Brain, Code, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Service } from '@/types';

const iconMap = {
  DollarSign,
  Brain,
  Code,
  Users,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card className="h-full flex flex-col">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6">
          <Icon className="w-8 h-8 text-white" />
        </div>

        <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
        
        <p className="text-slate-300 mb-6">{service.description}</p>

        <div className="flex-1 space-y-3 mb-6">
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-slate-300">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/10">
          <div>
            <p className="text-xs text-slate-400 uppercase mb-1">Starting at</p>
            <p className="text-2xl font-bold text-gradient">{service.price}</p>
          </div>
          <Button variant="outline">
            Learn More
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

