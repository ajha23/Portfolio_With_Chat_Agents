'use client';

import { motion } from 'framer-motion';
import { skills } from '@/lib/data/profile';
import Badge from '../ui/Badge';

const categories = {
  language: 'Languages',
  frontend: 'Frontend',
  backend: 'Backend',
  ai: 'AI/ML',
  database: 'Databases',
  cloud: 'Cloud',
  devops: 'DevOps',
};

export default function SkillsSection() {
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="space-y-8">
      {Object.entries(groupedSkills).map(([category, categorySkills], i) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-4 text-blue-400">
            {categories[category as keyof typeof categories]}
          </h3>
          <div className="flex flex-wrap gap-3">
            {categorySkills.map((skill) => (
              <Badge key={skill.name} variant="primary" className="text-sm">
                {skill.name} · {skill.years}yr{skill.years > 1 ? 's' : ''}
              </Badge>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

