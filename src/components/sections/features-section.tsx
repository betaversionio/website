'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Shield,
  Code2,
  Blocks,
  Palette,
  Rocket,
  Database,
  Lock,
  GitBranch,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built on Next.js 16 with edge runtime for blazing fast performance worldwide.',
    badge: 'Performance',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Security headers, CSP, and best practices baked in from day one.',
    badge: 'Security',
  },
  {
    icon: Code2,
    title: 'TypeScript First',
    description: 'Fully typed codebase with strict type checking for robust applications.',
    badge: 'Developer Experience',
  },
  {
    icon: Blocks,
    title: 'Component Library',
    description: 'Pre-built UI components with shadcn/ui for rapid development.',
    badge: 'UI/UX',
  },
  {
    icon: Palette,
    title: 'Beautiful Design',
    description: 'Modern, accessible design system with dark mode support out of the box.',
    badge: 'Design',
  },
  {
    icon: Rocket,
    title: 'Deploy Anywhere',
    description: 'Docker-ready with CI/CD pipelines. Deploy to Vercel, AWS, or any cloud.',
    badge: 'DevOps',
  },
  {
    icon: Database,
    title: 'Database Ready',
    description: 'Configured for Prisma, Drizzle, or your favorite ORM.',
    badge: 'Backend',
  },
  {
    icon: Lock,
    title: 'Auth Included',
    description: 'Authentication patterns ready for NextAuth, Clerk, or custom solutions.',
    badge: 'Authentication',
  },
  {
    icon: GitBranch,
    title: 'Git Workflows',
    description: 'Pre-configured GitHub Actions for testing, linting, and deployment.',
    badge: 'Automation',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-4">
            Features
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Everything you need to ship faster
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A complete stack with all the tools and configurations you need for modern web
            development.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={staggerItem}>
                <Card className="group h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <motion.div
                        className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20"
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
                      </motion.div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
