'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center md:px-8">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <motion.div
        className="absolute left-1/4 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content */}
      <motion.div
        className="mx-auto max-w-5xl space-y-8"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div className="flex justify-center" variants={staggerItem}>
          <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm">
            <Sparkles className="h-4 w-4" />
            <span>Introducing BetaVersion.io</span>
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          variants={staggerItem}
        >
          Build the future with{' '}
          <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            modern web
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl md:text-2xl"
          variants={staggerItem}
        >
          Enterprise-grade Next.js platform for developers who ship fast. Built with TypeScript,
          Tailwind CSS, and the latest web technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          variants={staggerItem}
        >
          <Button size="lg" className="gap-2 text-base transition-transform hover:scale-105" asChild>
            <Link href="#features">
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-base transition-transform hover:scale-105" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              View on GitHub
            </Link>
          </Button>
        </motion.div>

        {/* Stats or social proof */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-muted-foreground"
          variants={staggerItem}
        >
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span>Production Ready</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
            <span>TypeScript First</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-purple-500" />
            <span>Open Source</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
