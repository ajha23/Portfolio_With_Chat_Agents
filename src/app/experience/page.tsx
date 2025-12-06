'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import ExperienceCard from '@/components/experience/ExperienceCard';
import { experiences } from '@/lib/data/experience';
import { Briefcase } from 'lucide-react';

export default function ExperiencePage() {
  return (
    <div className="pt-20">
      <Section className="bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 glass-strong px-6 py-3 rounded-full mb-4"
          >
            <Briefcase className="w-6 h-6 text-blue-400" />
            <span className="text-lg font-semibold">Professional Experience</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold"
          >
            10+ Years of <span className="text-gradient">Excellence</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            Building enterprise-grade applications and leading engineering teams in the BFSI domain
          </motion.p>
        </div>
      </Section>

      <Section>
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((experience, i) => (
            <ExperienceCard key={experience.id} experience={experience} index={i} />
          ))}
        </div>
      </Section>
    </div>
  );
}

