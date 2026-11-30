import { Mail } from 'lucide-react';
import { personal } from '../data/personal';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/20">
      <div className="container-main flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-heading">{personal.name}</p>
          <p className="mt-2 text-sm text-muted">
            Building, learning, and solving problems with code.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="GitHub profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label="LinkedIn profile"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="icon-btn"
            aria-label="Send email"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-border/40 py-5 text-center text-xs text-muted">
        © 2026 Shiva Kumar Kudumula. All rights reserved.
      </div>
    </footer>
  );
}
