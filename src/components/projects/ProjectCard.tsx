'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const categoryColors = {
    ai: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
    fintech: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
    enterprise: 'bg-green-500/20 text-green-300 border-green-500/50',
    other: 'bg-slate-500/20 text-slate-300 border-slate-500/50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card className="h-full flex flex-col">
        {project.featured && (
          <div className="flex items-center gap-2 mb-4 text-yellow-400">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase">Featured Project</span>
          </div>
        )}

        <div className="flex-1 space-y-4">
          <div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[project.category]}`}>
              {project.category.toUpperCase()}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-gradient">
            {project.title}
          </h3>

          <p className="text-slate-300">
            {project.description}
          </p>

          <p className="text-sm text-slate-400">
            {project.longDescription}
          </p>

          <div>
            <h4 className="text-sm font-semibold text-slate-400 mb-2">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {project.link && (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="primary" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Live
              </Button>
            </a>
          )}
          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="outline" className="w-full">
                <Github className="w-4 h-4 mr-2" />
                Code
              </Button>
            </a>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

