import { motion } from 'framer-motion';
import { Code2, GraduationCap, Lightbulb } from 'lucide-react';
import { stats } from '../data/portfolio';
import { useLanguage } from '../i18n';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 },
};

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.about.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.about.title}
            <span className="text-gradient">{t.about.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: About Text */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                <GraduationCap size={24} className="text-primary" />
              </div>
              <p className="text-text-secondary leading-relaxed">
                {t.about.intro}
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                <Code2 size={24} className="text-primary" />
              </div>
              <p className="text-text-secondary leading-relaxed">
                {t.about.focus}
              </p>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                <Lightbulb size={24} className="text-primary" />
              </div>
              <p className="text-text-secondary leading-relaxed">
                {t.about.mindset}
              </p>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="glass-card rounded-2xl p-6 text-center lg:text-left hover:border-primary/30 transition-all duration-300"
              >
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted font-medium">{t.about.stats[index] ?? stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
