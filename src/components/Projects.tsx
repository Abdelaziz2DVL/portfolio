import { motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import { projects } from '../data/portfolio';
import { lookup, useLanguage } from '../i18n';

const projectColors: Record<string, string> = {
  lifeos: 'from-emerald-500/20 to-teal-500/20',
  hookpulse: 'from-blue-500/20 to-indigo-500/20',
  datahealth: 'from-purple-500/20 to-pink-500/20',
  roadwatchai: 'from-orange-500/20 to-red-500/20',
  spendiq: 'from-cyan-500/20 to-emerald-500/20',
};

const projectAccent: Record<string, string> = {
  lifeos: 'text-emerald-400',
  hookpulse: 'text-blue-400',
  datahealth: 'text-purple-400',
  roadwatchai: 'text-orange-400',
  spendiq: 'text-cyan-400',
};

const projectBorder: Record<string, string> = {
  lifeos: 'hover:border-emerald-500/30',
  hookpulse: 'hover:border-blue-500/30',
  datahealth: 'hover:border-purple-500/30',
  roadwatchai: 'hover:border-orange-500/30',
  spendiq: 'hover:border-cyan-500/30',
};

export default function Projects() {
  const { t } = useLanguage();
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.projects.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.projects.title}<span className="text-gradient">{t.projects.titleHighlight}</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-xl mx-auto">
            {t.projects.description}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card rounded-2xl overflow-hidden group transition-all duration-300 ${projectBorder[project.id] || 'hover:border-primary/30'}`}
            >
              {/* Project Visual */}
              <div className={`relative h-48 bg-gradient-to-br ${projectColors[project.id] || 'from-primary/20 to-primary/10'} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 grid-pattern opacity-50" />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10"
                >
                  <FolderGit2 size={48} className={`${projectAccent[project.id] || 'text-primary'} opacity-60`} />
                </motion.div>
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white/5 border border-white/10" />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="shrink-0 px-2.5 py-1 text-xs font-medium rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {t.projects.status}
                    </span>
                  )}
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-4">
                  {lookup(t.projects.descriptions, project.id, project.description)}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-surface-lighter text-text-secondary border border-border/50"
                    >
                      {lookup(t.skills.technologyLabels, tech, tech)}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-surface-lighter text-text-secondary border border-border hover:border-primary/30 hover:text-primary transition-all duration-200"
                      >
                        <Github size={16} />
                        {t.projects.code}
                      </motion.a>
                    )}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all duration-200"
                      >
                        <ExternalLink size={16} />
                        {t.projects.live}
                      </motion.a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
