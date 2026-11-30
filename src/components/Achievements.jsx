import { Trophy } from 'lucide-react';
import { achievements } from '../data/achievements';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" ariaLabelledby="achievements-heading">
      <SectionHeading
        id="achievements-heading"
        eyebrow="Achievements"
        title="Milestones"
        description="Verified progress in problem solving and project development."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((achievement) => (
          <article
            key={achievement}
            className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card/50 p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
              <Trophy size={18} aria-hidden="true" />
            </div>
            <p className="text-sm leading-relaxed text-body">{achievement}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
