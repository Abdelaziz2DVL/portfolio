import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { lookup, useLanguage } from '../i18n';

export default function Experience() {
  const { t } = useLanguage();
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.experience.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.experience.title}<span className="text-gradient">{t.experience.titleHighlight}</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-xl mx-auto">
            {t.experience.description}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent lg:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative flex flex-col lg:flex-row gap-8 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 lg:left-1/2 top-6 w-3 h-3 -translate-x-1/2 rounded-full bg-primary border-2 border-[#0a0a0b] shadow-lg shadow-primary/30 z-10" />

              {/* Content Card */}
              <div className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'lg:mr-auto lg:pr-0' : 'lg:ml-auto lg:pl-0'}`}>
                <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                      <Briefcase size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">
                        {lookup(t.experience.roles, exp.id, exp.role)}
                      </h3>
                      <p className="text-primary text-sm font-medium">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {lookup(t.experience.locations, exp.id, exp.location)}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-surface-lighter border border-border/50 font-mono">
                      {lookup(t.experience.durations, exp.id, exp.duration)}
                    </span>
                  </div>

                  {exp.project && (
                    <p className="text-sm font-medium text-text-primary mb-4">
                      {t.experience.projectLabel} <span className="text-primary">{t.experience.project}</span>
                    </p>
                  )}

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-4">
                    {lookup(t.experience.responsibilities, exp.id, exp.responsibilities).map((resp, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs font-medium rounded-md bg-surface-lighter text-text-muted border border-border/50"
                      >
                        {lookup(t.skills.technologyLabels, tech, tech)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
