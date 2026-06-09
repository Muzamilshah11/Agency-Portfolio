'use client';

import { motion } from 'framer-motion';

interface HeroContentProps {
  children: React.ReactNode;
  className?: string;
}

export function HeroContent({ children, className }: HeroContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CategoryCardProps {
  children: React.ReactNode;
  index: number;
}

export function CategoryCard({ children, index }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}