import type { Project } from '../../types/project'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
}

function getWebLink(value: string | null): string | null {
  if (!value) return null

  try {
    const url = new URL(value)

    return url.protocol === 'https:' || url.protocol === 'http:'
      ? url.href
      : null
  } catch {
    return null
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const githubUrl = getWebLink(project.githubUrl)
  const liveUrl = getWebLink(project.liveUrl)

  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <ul className="project-technologies" aria-label="Technologies">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      {(githubUrl || liveUrl) && (
        <div className="project-card-actions">
          {githubUrl && (
            <a
              className="button button-secondary"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title}`}
            >
              View source
            </a>
          )}

          {liveUrl && (
            <a
              className="button button-primary"
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the live demo for ${project.title}`}
            >
              Live demo
            </a>
          )}
        </div>
      )}
    </article>
  )
}