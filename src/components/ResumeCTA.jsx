import { Download, FileText } from 'lucide-react';
import { personal } from '../data/personal';
import SectionWrapper from './SectionWrapper';

export default function ResumeCTA() {
  return (
    <SectionWrapper id="resume" ariaLabelledby="resume-heading">
      <div className="rounded-2xl border border-border/70 bg-gradient-to-br from-accent/10 via-card/60 to-violet-500/5 p-8 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">Resume</p>
          <h2 id="resume-heading" className="mt-3 text-3xl font-semibold text-heading">
            View or download my resume
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A concise overview of my education, skills, projects, and experience for recruiters
            and collaborators.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={personal.resume.view}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FileText size={18} aria-hidden="true" />
            View Resume
          </a>
          <a
            href={personal.resume.download}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            title="Download may depend on Google Drive permissions"
          >
            <Download size={18} aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
