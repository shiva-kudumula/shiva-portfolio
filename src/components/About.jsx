import SectionWrapper, { SectionHeading } from './SectionWrapper';

const highlights = [
  'Computer Science Engineering student at Geethanjali College of Engineering and Technology',
  'Focused on full-stack development with React, Node.js, and MongoDB',
  'Interested in AI-powered applications and practical project building',
  'Practicing Data Structures and Algorithms on competitive programming platforms',
  'Continuously improving through hands-on development and structured learning',
];

export default function About() {
  return (
    <SectionWrapper id="about" ariaLabelledby="about-heading">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <SectionHeading
            id="about-heading"
            eyebrow="About"
            title="Building skills through practical development"
            description="A student developer focused on learning by building real applications and strengthening core computer science fundamentals."
          />
          <div className="space-y-4 text-base leading-relaxed text-muted">
            <p>
              I am a Computer Science Engineering student based in Hyderabad, interested in
              full-stack web development and AI-powered applications. I enjoy turning ideas into
              working projects — from responsive frontends to backend APIs and database-driven
              features.
            </p>
            <p>
              Alongside development, I practice Data Structures and Algorithms to strengthen
              problem-solving skills. My goal is to keep building practical projects, learn from
              real implementation challenges, and grow as a capable full-stack developer.
            </p>
          </div>
        </div>

        <ul className="space-y-3" aria-label="Professional highlights">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-border/70 bg-card/50 px-5 py-4 text-sm leading-relaxed text-body"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
