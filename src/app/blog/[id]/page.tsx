'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { getBlogPost, getBlogContent } from '@/lib/data/blog';
import type { BlogPost } from '@/types';

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === 'string' ? params.id : '';
  const [post, setPost] = useState<BlogPost | null>(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundPost = getBlogPost(id);
      const foundContent = getBlogContent(id);
      
      if (foundPost) {
        setPost(foundPost);
        setContent(foundContent);
      } else {
        router.push('/blog');
      }
      setLoading(false);
    }
  }, [id, router]);

  const handleShare = async () => {
    if (!post) return;
    
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading || !post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Section className="bg-gradient-to-br from-slate-950 via-emerald-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Link href="/blog">
              <Button variant="outline" size="sm" className="group">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <Badge variant="primary" className="text-sm">
              {post.category}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </button>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Content Section */}
      <Section>
        <article className="max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-12">
            {content ? (
              <div className="blog-content space-y-6">
                <div className="prose prose-invert prose-lg max-w-none text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {content}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <p className="text-xl text-slate-400 mb-4">Content coming soon!</p>
                  <p className="text-slate-500">{post.excerpt}</p>
                </div>
                
                {/* Placeholder content */}
                <div className="space-y-4 text-slate-300">
                  <p className="text-lg leading-relaxed">
                    This article is currently being written. Check back soon for the full content!
                  </p>
                  <p className="leading-relaxed">
                    In the meantime, you can explore other articles in our blog section.
                  </p>
                </div>
              </div>
            )}
          </div>
        </article>
      </Section>

      {/* Navigation */}
      <Section className="bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center">
            <Link href="/blog">
              <Button variant="outline" className="group">
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                All Posts
              </Button>
            </Link>
            <Button variant="primary" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share Article
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
