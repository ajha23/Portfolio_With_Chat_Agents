'use client';

import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { icon: Github, href: 'https://github.com/ajha23', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/akhilesh-jha/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/445Jha', label: 'X' },
  { icon: Mail, href: 'mailto:akhilesh.jha.445@gmail.com', label: 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative glass dark:glass border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">Akhilesh Jha</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Senior Software Engineer specializing in AI agents, fintech solutions, and enterprise applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Experience', 'Projects', 'Services', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    href={`/${link.toLowerCase()}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass dark:glass-strong p-3 rounded-lg bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 transition-all hover:scale-110 text-slate-900 dark:text-slate-50"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/10 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-sm flex items-center justify-center gap-2">
            © {currentYear} Akhilesh Jha. Made with <Heart className="w-4 h-4 text-red-500 animate-pulse" /> and Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}

