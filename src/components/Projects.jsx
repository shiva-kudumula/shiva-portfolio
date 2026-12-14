import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <SectionWrapper id="projects" ariaLabelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projects"
        title="Featured work"
        description="Practical applications built to learn full-stack development, responsive design, and AI integration."
      />

      <div className="grid gap-6">
        {featured && (
          <ProjectCard
            project={featured}
            featured
            onOpenDetails={setSelectedProject}
          />
        )}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {others.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
