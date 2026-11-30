import { skillCategories } from '../data/skills';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Skills() {
  return (
    <SectionWrapper id="skills" ariaLabelledby="skills-heading" className="bg-card/20">
      <SectionHeading
        id="skills-heading"
        eyebrow="Skills"
        title="Technologies & fundamentals"
        description="Tools and concepts I use while building projects and learning computer science."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="rounded-2xl border border-border/70 bg-card/50 p-6 transition-colors hover:border-accent/30"
          >
            <h3 className="text-base font-semibold text-heading">{category.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span className="skill-badge">{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
