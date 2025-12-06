'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Journey from '@/components/about/Journey';
import SkillsSection from '@/components/about/SkillsSection';
import { profileData } from '@/lib/data/profile';
import { Code2, Rocket, Users, Award } from 'lucide-react';

const stats = [
  { icon: Code2, label: 'Years of Experience', value: '10+' },
  { icon: Rocket, label: 'Projects Delivered', value: '50+' },
  { icon: Users, label: 'Team Members Led', value: '15+' },
  { icon: Award, label: 'Technologies Mastered', value: '20+' },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Section className="bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold"
          >
            About <span className="text-gradient">Akhilesh Jha</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            {profileData.bio}
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {stats.map((stat, i) => (
            <Card key={i} className="text-center">
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-400" />
              <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </Card>
          ))}
        </motion.div>
      </Section>

      {/* Journey */}
      <Section>
        <h2 className="text-4xl font-bold text-center mb-12">My Journey</h2>
        <Journey />
      </Section>

      {/* Skills */}
      <Section className="bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Technical Expertise</h2>
          <Card>
            <SkillsSection />
          </Card>
        </div>
      </Section>

      {/* Goals */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Current Focus</h2>
          <Card>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-lg text-slate-300">Building cutting-edge AI agents powered by RAG and LLMs</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <p className="text-lg text-slate-300">Advancing towards becoming a software architect</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
                <p className="text-lg text-slate-300">Developing Settlement-as-a-Service API platforms for fintechs</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2" />
                <p className="text-lg text-slate-300">Expanding expertise in Python for AI tool development</p>
              </li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}

