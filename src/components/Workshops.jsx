import { CalendarDays } from 'lucide-react';
import { workshops } from '../data/workshops';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Workshops() {
  return (
    <SectionWrapper id="workshops" ariaLabelledby="workshops-heading">
      <SectionHeading
        id="workshops-heading"
        eyebrow="Workshops"
        title="Workshops & participation"
        description="Additional learning events and community participation."
      />

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {workshops.map((workshop) => (
          <li
            key={workshop}
            className="flex items-start gap-3 rounded-xl border border-border/50 bg-card/30 px-4 py-3 text-sm text-muted"
          >
            <CalendarDays size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            {workshop}
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
