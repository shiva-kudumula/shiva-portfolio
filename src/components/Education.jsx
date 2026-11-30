import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/education';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Education() {
  return (
    <SectionWrapper id="education" ariaLabelledby="education-heading" className="bg-card/30">
      <SectionHeading
        id="education-heading"
        eyebrow="Education"
        title="Academic background"
        description="My educational journey in computer science and foundational academics."
      />

      <ol className="relative ml-2 space-y-6 border-l border-border pl-8 sm:ml-4">
        {education.map((item) => (
          <li key={item.degree} className="relative">
            <span
              className="absolute -left-[37px] top-7 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-accent"
              aria-hidden="true"
            >
              <GraduationCap size={14} />
            </span>
            <article className="rounded-2xl border border-border/80 bg-card/70 p-6">
              <p className="text-sm font-medium text-accent">{item.period}</p>
              <h3 className="mt-2 text-xl font-semibold text-heading">{item.degree}</h3>
              <p className="mt-1 font-medium text-body">{item.institution}</p>
              <p className="mt-3 text-sm text-muted">{item.details}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin size={14} aria-hidden="true" />
                {item.location}
              </p>
            </article>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
