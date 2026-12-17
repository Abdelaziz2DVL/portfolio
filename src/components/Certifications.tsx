import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certifications } from '../data/portfolio';
import { useLanguage } from '../i18n';

export default function Certifications() {
  const { t } = useLanguage();
  return (
    <section id="certifications" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.certifications.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.certifications.title}<span className="text-gradient">{t.certifications.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((certification, index) => (
            <motion.article
              key={certification.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <Award size={24} className="text-primary" />
              </div>
              <h3 className="text-base font-semibold leading-relaxed text-text-primary">
                {certification.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
