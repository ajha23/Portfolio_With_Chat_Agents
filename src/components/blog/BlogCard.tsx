'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link href={`/blog/${post.id}`}>
        <Card className="h-full flex flex-col group">
          {post.image && (
            <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4" />
          )}

          <Badge variant="primary" className="w-fit mb-3">
            {post.category}
          </Badge>

          <h3 className="text-xl font-bold mb-3 group-hover:text-gradient transition-colors">
            {post.title}
          </h3>

          <p className="text-slate-300 mb-4 flex-1">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between text-sm text-slate-400 pt-4 border-t border-white/10">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

