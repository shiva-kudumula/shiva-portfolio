import { Briefcase, MapPin } from 'lucide-react';
import { experience } from '../data/experience';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Experience() {
  return (
    <SectionWrapper id="experience" ariaLabelledby="experience-heading">
      <SectionHeading
        id="experience-heading"
        eyebrow="Experience"
        title="Professional experience"
        description="Hands-on training and internship experience in full-stack web development."
      />

      <div className="space-y-6">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="rounded-2xl border border-border/70 bg-card/50 p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                  <Briefcase size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-heading">{item.role}</h3>
                  <p className="mt-1 font-medium text-accent">{item.company}</p>
                </div>
              </div>
              <div className="text-sm text-muted sm:text-right">
                <p>{item.period}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 sm:justify-end">
                  <MapPin size={14} aria-hidden="true" />
                  {item.location}
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 border-t border-border/60 pt-6">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
