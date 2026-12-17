import type React from 'react';
import { motion } from 'framer-motion';
import { Server, Layout, Database, Wrench, ShieldCheck, Code2, Workflow } from 'lucide-react';
import { skillCategories } from '../data/portfolio';
import { lookup, useLanguage } from '../i18n';

const iconMap: Record<string, React.ElementType> = {
  server: Server,
  layout: Layout,
  database: Database,
  wrench: Wrench,
  shield: ShieldCheck,
  code: Code2,
  workflow: Workflow,
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
};

export default function Skills() {
  const { t } = useLanguage();
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.skills.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.skills.title}<span className="text-gradient">{t.skills.titleHighlight}</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-xl mx-auto">
            {t.skills.description}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                {/* Category Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon size={22} className="text-primary" />
                </div>

                {/* Category Title */}
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  {lookup(t.skills.categories, category.id, category.title)}
                </h3>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-surface-lighter text-text-secondary border border-border/50 hover:border-primary/30 hover:text-primary transition-all duration-200"
                    >
                      {lookup(t.skills.technologyLabels, skill, skill)}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Code(props: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 24}
      height={props.size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
