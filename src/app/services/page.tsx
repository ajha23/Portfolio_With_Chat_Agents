'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import ServiceCard from '@/components/services/ServiceCard';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { services } from '@/lib/data/services';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <Section className="bg-gradient-to-br from-slate-950 via-indigo-950/30 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 glass-strong px-6 py-3 rounded-full mb-4"
          >
            <Sparkles className="w-6 h-6 text-indigo-400" />
            <span className="text-lg font-semibold">Services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold"
          >
            Enterprise-Grade <span className="text-gradient">Solutions</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            Specialized in AI development, fintech infrastructure, and full-stack engineering
          </motion.p>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-blue-950/50 to-purple-950/50">
        <Card className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Let&apos;s discuss how I can help build your next innovative solution
          </p>
          <Link href="/contact">
            <Button variant="primary" size="lg" className="group">
              Get In Touch
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </Card>
      </Section>
    </div>
  );
}
