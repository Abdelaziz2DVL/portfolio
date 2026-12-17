import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useLanguage } from '../i18n';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo / Name */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-text-primary">
              {personalInfo.name.split(' ')[0]}
              <span className="text-primary">.</span>
            </h3>
            <p className="text-sm text-text-muted mt-2">
              {t.hero.role}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              aria-label={t.footer.githubLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              aria-label={t.footer.linkedinLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label={t.footer.emailLabel}
              className="p-2.5 rounded-lg text-text-muted hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="text-sm text-text-muted">
              © {currentYear} {personalInfo.name}. {t.footer.allRights}
            </p>
            <p className="text-xs text-text-muted flex items-center justify-center gap-1">
              {t.footer.designed} <Heart size={12} className="text-primary fill-primary" /> {t.footer.passion}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
