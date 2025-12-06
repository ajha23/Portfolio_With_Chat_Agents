'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import BlogCard from '@/components/blog/BlogCard';
import { BookOpen } from 'lucide-react';
import { blogPosts } from '@/lib/data/blog';

export default function BlogPage() {
  return (
    <div className="pt-20">
      <Section className="bg-gradient-to-br from-slate-950 via-emerald-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 glass-strong px-6 py-3 rounded-full mb-4"
          >
            <BookOpen className="w-6 h-6 text-emerald-400" />
            <span className="text-lg font-semibold">Blog</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold"
          >
            Insights & <span className="text-gradient">Articles</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            Sharing knowledge about AI, fintech, and software architecture
          </motion.p>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </Section>
    </div>
  );
}

