import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '../data/portfolio';
import { lookup, useLanguage } from '../i18n';

export default function Education() {
  const { t } = useLanguage();
  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.education.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.education.title}<span className="text-gradient">{t.education.titleHighlight}</span>
          </h2>
        </motion.div>

        {/* Education Cards */}
        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Icon */}
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 shrink-0">
                  <GraduationCap size={32} className="text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {lookup(t.education.degrees, edu.id, edu.degree)}
                  </h3>
                  <p className="text-primary font-medium mb-3">
                    {edu.school}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-text-muted mb-4">
                    <Calendar size={14} />
                    <span>{lookup(t.education.durations, edu.id, edu.duration)}</span>
                  </div>

                  {edu.description && (
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
