"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const features = [
    { name: 'AI Chat', description: 'Advanced conversational AI with context awareness.', icon: 'ph:chat-teardrop-light' },
    { name: 'Content Generation', description: 'Generate blogs, emails, and social media posts in seconds.', icon: 'ph:lightning-light' },
    { name: 'Prompt Library', description: 'Save and reuse your most effective prompts.', icon: 'ph:bookmark-simple-light' },
    { name: 'History Tracking', description: 'Never lose a great conversation with automatic history.', icon: 'ph:clock-counter-clockwise-light' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar main*/}
      <header className="px-6 h-20 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-none bg-primary text-background">
            <Icon icon="ph:sparkles-light" className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            AI Workspace
          </span>
        </div>
        <div>
          <Link href="/dashboard">
            <Button className="rounded-none font-semibold">
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative px-6 py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 -z-10" />

          <div className="max-w-5xl mx-auto text-center space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight"
            >
              Your AI-powered <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-indigo-500 to-secondary">
                workspace for productivity
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto"
            >
              Chat, generate content, and manage your AI workflows in one beautifully designed dashboard.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center gap-4 pt-4"
            >
              <Link href="/dashboard">
                <Button size="lg" className="rounded-none text-lg h-14 px-8 group font-semibold shadow-none">
                  Start Free <Icon icon="ph:arrow-right-light" className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/chat">
                <Button size="lg" variant="outline" className="rounded-none text-lg h-14 px-8 font-semibold">
                  Try AI Chat
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6 bg-white dark:bg-card">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need in one place</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Experience the future of work with our suite of integrated AI tools.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-none border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-card hover:shadow-none transition-all"
                >
                  <div className="h-12 w-12 bg-primary/10 text-primary rounded-none flex items-center justify-center mb-6">
                    <Icon icon={feature.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {['Free', 'Pro', 'Team'].map((plan) => (
                <div key={plan} className={`p-8 rounded-none border ${plan === 'Pro' ? 'border-primary shadow-none relative transform md:-translate-y-4 bg-white dark:bg-card' : 'border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-card/50'}`}>
                  {plan === 'Pro' && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-background px-3 py-1 rounded-none text-xs font-bold uppercase tracking-wide">Most Popular</span>}
                  <h3 className="text-2xl font-bold">{plan}</h3>
                  <p className="mt-4 text-gray-500">${plan === 'Free' ? '0' : plan === 'Pro' ? '19' : '49'} <span className="text-sm">/ month</span></p>
                  <ul className="mt-8 space-y-4 mb-8">
                    {[1, 2, 3, 4].map(i => <li key={i} className="flex items-center text-sm text-gray-600 dark:text-gray-400"><Check className="h-4 w-4 text-emerald-500 mr-2" /> Feature {i} included</li>)}
                  </ul>
                  <Button variant={plan === 'Pro' ? 'primary' : 'outline'} className="w-full rounded-none">Get Started</Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 dark:border-gray-800 mt-auto text-center text-gray-500 dark:text-gray-400">
        <p>© 2026 AI Workspace. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Simple check icon for pricing block
function Check({ className }: { className?: string }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>
}
