import Hero from '@/components/home/Hero';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { projects } from '@/lib/data/projects';
import { services } from '@/lib/data/services';
import ProjectCard from '@/components/projects/ProjectCard';
import ServiceCard from '@/components/services/ServiceCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const featuredServices = services.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <Section className="bg-gradient-to-b from-slate-50 dark:from-slate-950 to-white dark:to-slate-900">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Showcasing cutting-edge AI agents, fintech platforms, and enterprise solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/projects">
            <Button variant="outline" size="lg">
              View All Projects
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </Section>

      {/* Services */}
      <Section className="bg-white dark:bg-slate-950">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Services</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Enterprise-grade solutions for your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="primary" size="lg">
              Explore All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </Section>
    </>
  );
}

