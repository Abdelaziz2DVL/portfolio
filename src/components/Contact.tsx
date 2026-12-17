import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Send, CheckCircle, AlertCircle, LoaderCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useLanguage } from '../i18n';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const emptyForm: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export default function Contact() {
  const { t } = useLanguage();
  const openedAtRef = useRef(Date.now());
  const isSubmittingRef = useRef(false);
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = t.contact.nameRequired;
    if (!formData.email.trim()) {
      newErrors.email = t.contact.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.emailInvalid;
    }
    if (!formData.subject.trim()) newErrors.subject = t.contact.subjectRequired;
    if (!formData.message.trim()) {
      newErrors.message = t.contact.messageRequired;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t.contact.messageTooShort;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    if (!validateForm()) return;

    if (formData.website.trim()) {
      setSubmitStatus('error');
      setSubmitMessage(t.contact.honeypotError);
      setFormData(emptyForm);
      return;
    }

    if (Date.now() - openedAtRef.current < 3000) {
      setSubmitStatus('error');
      setSubmitMessage(t.contact.waitBeforeSending);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    if (!serviceId || !templateId || !publicKey) {
      if (import.meta.env.DEV) {
        const missingSettings = [
          !serviceId && 'VITE_EMAILJS_SERVICE_ID',
          !templateId && 'VITE_EMAILJS_TEMPLATE_ID',
          !publicKey && 'VITE_EMAILJS_PUBLIC_KEY',
        ].filter(Boolean);
        console.error('[Contact form] Missing EmailJS configuration:', missingSettings);
      }
      setSubmitStatus('error');
      setSubmitMessage(t.contact.unavailable);
      return;
    }

    isSubmittingRef.current = true;
    setIsSending(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          reply_to: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        { publicKey },
      );

      setSubmitStatus('success');
      setSubmitMessage(t.contact.success);
      setFormData(emptyForm);
      setErrors({});
      openedAtRef.current = Date.now();
    } catch (error: unknown) {
      if (import.meta.env.DEV) {
        console.error('[Contact form] EmailJS submission failed:', error);
      }
      setSubmitStatus('error');
      setSubmitMessage(t.contact.unavailable);
    } finally {
      isSubmittingRef.current = false;
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitStatus !== 'idle') setSubmitStatus('idle');
    if (submitMessage) setSubmitMessage('');
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const fieldClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3 rounded-xl bg-surface-lighter border ${
      errors[field] ? 'border-red-500/50' : 'border-border'
    } text-text-primary placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-200`;

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">{t.contact.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 text-text-primary">
            {t.contact.title}<span className="text-gradient">{t.contact.titleHighlight}</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-xl mx-auto">
            {t.contact.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">{t.contact.getInTouch}</h3>
              <p className="text-text-secondary leading-relaxed">
                {t.contact.intro}
              </p>
            </div>

            <div className="space-y-4">
              <motion.a href={`mailto:${personalInfo.email}`} whileHover={{ x: 4 }} className="flex items-center gap-4 p-4 rounded-xl glass-card hover:border-primary/30 transition-all duration-200 group">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors"><Mail size={20} className="text-primary" /></div>
                <div><p className="text-sm text-text-muted">{t.contact.emailMe}</p><p className="text-text-primary font-medium">{personalInfo.email}</p></div>
              </motion.a>

              <motion.a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" whileHover={{ x: 4 }} className="flex items-center gap-4 p-4 rounded-xl glass-card hover:border-primary/30 transition-all duration-200 group">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors"><Linkedin size={20} className="text-primary" /></div>
                <div><p className="text-sm text-text-muted">{t.contact.linkedin}</p><p className="text-text-primary font-medium">{t.contact.connect}</p></div>
              </motion.a>

            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass-card rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center" role="status" aria-live="polite">
                  <CheckCircle size={48} className="text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-text-primary mb-2">{t.contact.sentTitle}</h3>
                  <p className="text-text-muted">{submitMessage}</p>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
                  </div>

                  {[
                    { id: 'name', label: t.contact.name, type: 'text', placeholder: t.contact.namePlaceholder },
                    { id: 'email', label: t.contact.email, type: 'email', placeholder: t.contact.emailPlaceholder },
                    { id: 'subject', label: t.contact.subject, type: 'text', placeholder: t.contact.subjectPlaceholder },
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-sm font-medium text-text-secondary mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        id={field.id}
                        name={field.id}
                        value={formData[field.id as 'name' | 'email' | 'subject']}
                        onChange={handleChange}
                        required
                        disabled={isSending}
                        className={fieldClass(field.id as keyof FormErrors)}
                        placeholder={field.placeholder}
                        aria-invalid={Boolean(errors[field.id as keyof FormErrors])}
                        aria-describedby={errors[field.id as keyof FormErrors] ? `${field.id}-error` : undefined}
                      />
                      {errors[field.id as keyof FormErrors] && (
                        <p id={`${field.id}-error`} className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} />{errors[field.id as keyof FormErrors]}</p>
                      )}
                    </div>
                  ))}

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">{t.contact.message}</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} required disabled={isSending} className={`${fieldClass('message')} resize-none`} placeholder={t.contact.messagePlaceholder} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
                    {errors.message && <p id="message-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12} />{errors.message}</p>}
                  </div>

                  {submitStatus === 'error' && submitMessage && (
                    <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/5 text-sm text-red-300 flex items-start gap-2" role="alert" aria-live="assertive">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <span>
                        {submitMessage}{' '}
                        <a href={`mailto:${personalInfo.email}`} className="font-semibold underline underline-offset-2 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                          {t.contact.emailFallback}
                        </a>
                      </span>
                    </div>
                  )}

                  <motion.button type="submit" disabled={isSending} whileHover={isSending ? undefined : { scale: 1.01 }} whileTap={isSending ? undefined : { scale: 0.99 }} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-medium rounded-xl hover:bg-primary-light transition-colors duration-200 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed">
                    {isSending ? <><LoaderCircle size={16} className="animate-spin" />{t.contact.sending}</> : <><Send size={16} />{t.contact.send}</>}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
