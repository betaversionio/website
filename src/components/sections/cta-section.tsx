'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function CTASection() {
  return (
    <section className="px-6 py-24 md:px-8">
      <motion.div
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-12 text-center shadow-xl">
          {/* Background effect */}
          <div className="absolute inset-0 -z-10 bg-grid-white/5" />
          <motion.div
            className="absolute left-0 top-0 -z-10 h-full w-full"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.15), transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(120, 119, 198, 0.15), transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.15), transparent 50%)',
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          />

          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Ready to build something amazing?
          </motion.h2>
          <motion.p
            className="mb-8 text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Get started with BetaVersion.io today and ship your next project in record time.
          </motion.p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Button size="lg" className="gap-2 transition-transform hover:scale-105" asChild>
              <Link href="#get-started">
                Get Started Now
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 transition-transform hover:scale-105" asChild>
              <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                Star on GitHub
              </Link>
            </Button>
          </motion.div>

          <motion.div
            className="mt-8 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            MIT Licensed • Open Source • Free Forever
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
