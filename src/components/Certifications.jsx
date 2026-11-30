import { Award, ExternalLink } from 'lucide-react';
import { certifications } from '../data/certifications';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" ariaLabelledby="certifications-heading" className="bg-card/20">
      <SectionHeading
        id="certifications-heading"
        eyebrow="Certifications"
        title="Learning credentials"
        description="Certifications completed through structured programs and online courses."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <article
            key={`${cert.title}-${cert.organization}`}
            className="flex flex-col rounded-2xl border border-border/70 bg-card/50 p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-accent">
              <Award size={18} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-heading">{cert.title}</h3>
            <p className="mt-2 text-sm text-muted">{cert.organization}</p>
            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-accent transition-colors hover:text-heading"
              >
                <ExternalLink size={14} aria-hidden="true" />
                View Certificate
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Certificate URL not available yet"
                className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-muted/60 cursor-not-allowed"
              >
                <ExternalLink size={14} aria-hidden="true" />
                View Certificate
                <span className="rounded-full bg-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                  URL pending
                </span>
              </button>
            )}
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
