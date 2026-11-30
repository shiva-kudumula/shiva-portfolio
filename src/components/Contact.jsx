import { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { personal } from '../data/personal';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionWrapper id="contact" ariaLabelledby="contact-heading">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact"
            title="Let's build something meaningful"
            description="Open to internship opportunities, collaborations, and conversations with recruiters and fellow developers."
          />

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-3 text-body transition-colors hover:text-accent"
              >
                <Mail size={18} aria-hidden="true" />
                {personal.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:+91${personal.phone}`}
                className="inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
              >
                <Phone size={16} aria-hidden="true" />
                {personal.phone}
              </a>
            </li>
            <li>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-body transition-colors hover:text-accent"
              >
                <LinkedinIcon size={18} />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-body transition-colors hover:text-accent"
              >
                <GithubIcon size={18} />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border/70 bg-card/50 p-6 sm:p-8"
          aria-label="Contact form"
        >
          <p className="mb-6 text-sm text-muted">
            This form opens your email client with a pre-filled message. No backend is configured yet.
          </p>

          <div className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="form-input"
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="form-input"
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="form-input resize-y"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary mt-6 inline-flex items-center gap-2">
            <Send size={16} aria-hidden="true" />
            Send Message
          </button>
        </form>
      </div>
    </SectionWrapper>
  );
}
