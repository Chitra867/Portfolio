import type { Project } from '../../types/project'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <ul className="project-technologies" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      <a
        className="button button-secondary"
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View source code for ${project.title}`}
      >
        View source
      </a>
    </article>
  )
}