'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import ProjectCard from '@/components/projects/ProjectCard';
import { projects } from '@/lib/data/projects';
import { Layers } from 'lucide-react';

const categories = [
  { value: 'all', label: 'All Projects' },
  { value: 'ai', label: 'AI & ML' },
  { value: 'fintech', label: 'Fintech' },
  { value: 'enterprise', label: 'Enterprise' },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-20">
      <Section className="bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 glass-strong px-6 py-3 rounded-full mb-4"
          >
            <Layers className="w-6 h-6 text-purple-400" />
            <span className="text-lg font-semibold">Portfolio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            Showcasing AI agents, fintech platforms, and enterprise solutions
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category.value
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'glass-strong hover:bg-white/10'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-slate-400">No projects found in this category.</p>
          </div>
        )}
      </Section>
    </div>
  );
}

