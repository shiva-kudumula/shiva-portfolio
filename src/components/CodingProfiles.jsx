import { ArrowUpRight, Code2 } from 'lucide-react';
import { codingProfiles } from '../data/profiles';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function CodingProfiles() {
  return (
    <SectionWrapper id="coding-profiles" ariaLabelledby="coding-profiles-heading" className="bg-card/20">
      <SectionHeading
        id="coding-profiles-heading"
        eyebrow="Coding Profiles"
        title="Coding Profiles"
        description="Platforms where I practice problem solving and share project work."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {codingProfiles.map((profile) => (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl border border-border/70 bg-card/50 px-5 py-4 transition-all hover:border-accent/40 hover:bg-card"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-accent transition-colors group-hover:border-accent/30">
                <Code2 size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-heading">{profile.name}</p>
                {profile.note && (
                  <p className="text-xs text-muted">{profile.note}</p>
                )}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-sm text-accent">
              Visit Profile
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
}
