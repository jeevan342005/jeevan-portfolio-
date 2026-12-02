import { useCallback, useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

/**
 * Featured projects showcase with responsive three-column grid and detail modal.
 */
export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="projects-section section-shell">
      <div className="projects-ambient-glow" aria-hidden="true" />

      <SectionHeader
        eyebrow="FEATURED WORK"
        title="PROJECTS"
        accent="."
        subtitle="Selected full-stack, AI security, graph intelligence, and NLP systems engineered for real-world impact."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
