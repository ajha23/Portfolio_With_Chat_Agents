'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import ContactForm from '@/components/contact/ContactForm';
import Card from '@/components/ui/Card';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import { profileData } from '@/lib/data/profile';

const contactInfo = [
  { icon: Mail, label: 'Email', value: profileData.email, href: `mailto:${profileData.email}` },
  { icon: MapPin, label: 'Location', value: profileData.location },
  { icon: Phone, label: 'Phone', value: '+91 828 705 3177', href: 'tel:+918287053177' },
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: profileData.social.github },
  { icon: Linkedin, label: 'LinkedIn', href: profileData.social.linkedin },
  { icon: Twitter, label: 'Twitter', href: profileData.social.twitter },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Section className="bg-gradient-to-br from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-slate-50"
          >
            Let&apos;s Work <span className="text-gradient">Together</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300"
          >
            Have a project in mind? Let&apos;s discuss how we can bring your ideas to life
          </motion.p>
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <item.icon className="w-5 h-5 text-slate-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-slate-200 hover:text-slate-50 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-200">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold mb-6">Connect on Social</h3>
              <div className="space-y-3">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="flex items-center gap-3 p-3 glass rounded-lg hover:bg-white/10 transition-all group text-slate-50"
                  >
                    <social.icon className="w-5 h-5 text-slate-400" />
                    <span className="group-hover:text-slate-200 transition-colors">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </Section>
    </div>
  );
}
