import { useState } from 'react'
import ProjectCard from '../components/ui/ProjectCard'
import { useProjects } from '../hooks/useProjects'
import './Projects.css'

export default function Projects() {
  const { projects, isLoading, error, retry } = useProjects()
  const [searchTerm, setSearchTerm] = useState('')

  const query = searchTerm.trim().toLowerCase()

  const filteredProjects = projects.filter((project) => {
    const searchableText = [
      project.title,
      project.description,
      ...project.technologies,
    ]
      .join(' ')
      .toLowerCase()

    return searchableText.includes(query)
  })

  const hasLoaded = !isLoading && error === null

  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
      aria-busy={isLoading}
    >
      <div className="projects-content">
        <p className="eyebrow">SELECTED PROJECTS</p>
        <h2 id="projects-heading">Things I’ve been building.</h2>

        <p className="projects-intro">
          A selection of my web applications, mobile projects,
          and AI experiments.
        </p>

        <div className="project-search">
          <label htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            type="search"
            placeholder="Try Django, Python, or Expo"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            maxLength={100}
            disabled={isLoading || error !== null}
          />
        </div>

        {isLoading && (
          <p className="project-results" role="status">
            Loading projects…
          </p>
        )}

        {error && (
          <div className="project-empty" role="alert">
            <h3>Projects are temporarily unavailable</h3>
            <p>{error}</p>
            <button
              className="button button-secondary project-retry"
              type="button"
              onClick={retry}
            >
              Try again
            </button>
          </div>
        )}

        {hasLoaded && (
          <>
            <p className="project-results" role="status">
              Projects found: {filteredProjects.length}
            </p>

            {filteredProjects.length > 0 ? (
              <div className="project-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="project-empty">
                <h3>
                  {projects.length === 0
                    ? 'Projects are coming soon'
                    : 'No matching projects'}
                </h3>
                <p>
                  {projects.length === 0
                    ? 'Check back soon for new work.'
                    : 'Try another name or technology, or clear the search.'}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}