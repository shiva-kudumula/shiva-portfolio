import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import ProjectPreview from './ProjectPreview';
import { GithubIcon } from './SocialIcons';

export default function ProjectCard({ project, onOpenDetails, featured = false }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`group relative flex h-full overflow-hidden rounded-2xl border border-border/80 bg-card/70 ${
        featured ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <div className={featured ? 'relative lg:w-[46%]' : 'relative'}>
        {project.featured && (
          <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-surface/80 px-3 py-1 text-xs font-medium text-accent backdrop-blur-sm">
            <Sparkles size={12} aria-hidden="true" />
            Featured Project
          </span>
        )}
        <ProjectPreview project={project} featured={featured} />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className={`font-semibold text-heading ${featured ? 'text-2xl' : 'text-xl'}`}>
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, featured ? 8 : 5).map((tech) => (
            <li key={tech}>
              <span className="skill-badge">{tech}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-sm"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="rounded-md text-sm font-medium text-accent transition-colors hover:text-heading"
          >
            View details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
