import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Code2, Database, Globe, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useLanguage } from '../i18n';

const floatingIcons = [
  { icon: Code2, x: '10%', y: '20%', delay: 0, size: 20 },
  { icon: Database, x: '85%', y: '15%', delay: 1, size: 18 },
  { icon: Globe, x: '75%', y: '70%', delay: 2, size: 22 },
  { icon: Terminal, x: '15%', y: '75%', delay: 1.5, size: 16 },
  { icon: Code2, x: '90%', y: '45%', delay: 0.5, size: 14 },
  { icon: Database, x: '5%', y: '50%', delay: 2.5, size: 16 },
];

export default function Hero() {
  const { t } = useLanguage();
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-28 lg:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/10 pointer-events-none"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.3, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 6,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <item.icon size={item.size} />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-[380px] lg:h-[380px] rounded-full border-4 border-primary/40 p-1 glow-primary">
            <img
              src="/profile.png"
              alt={t.hero.portraitAlt}
              className="w-full h-full rounded-full object-cover"
              width="1280"
              height="1280"
              fetchPriority="high"
            />
          </div>
        </motion.div>

        {/* Badge */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-primary font-medium">{t.hero.badge}</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-4"
        >
          {t.hero.greeting}{' '}
          <span className="text-gradient">{personalInfo.name}</span>
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl lg:text-3xl font-semibold text-text-secondary mb-6"
        >
          {t.hero.role}
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
        >
          {t.hero.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScroll('projects')}
            className="px-8 py-3.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-light transition-colors duration-200 shadow-lg shadow-primary/20"
          >
            {t.hero.viewProjects}
          </motion.button>
          <motion.a
            href={personalInfo.cvUrl}
            download="Nasr_Abdelaziz_CV.pdf"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3.5 bg-surface-light text-text-primary font-medium rounded-lg border border-border hover:border-primary/30 transition-all duration-200"
          >
            {t.hero.downloadCv}
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center lg:justify-start gap-4"
        >
          <motion.a
            href={personalInfo.github}
            aria-label={t.hero.githubLabel}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-xl bg-surface-light border border-border hover:border-primary/30 text-text-secondary hover:text-primary transition-all duration-200"
          >
            <Github size={20} />
          </motion.a>
          <motion.a
            href={personalInfo.linkedin}
            aria-label={t.hero.linkedinLabel}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-xl bg-surface-light border border-border hover:border-primary/30 text-text-secondary hover:text-primary transition-all duration-200"
          >
            <Linkedin size={20} />
          </motion.a>
          <motion.a
            href={`mailto:${personalInfo.email}`}
            aria-label={t.hero.emailLabel}
            whileHover={{ scale: 1.1, y: -2 }}
            className="p-3 rounded-xl bg-surface-light border border-border hover:border-primary/30 text-text-secondary hover:text-primary transition-all duration-200"
          >
            <Mail size={20} />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-text-muted cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={t.hero.scrollLabel}
            onClick={() => handleScroll('about')}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleScroll('about');
              }
            }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
