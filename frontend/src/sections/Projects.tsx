import { useState } from 'react'
import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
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

  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="projects-content">
        <p className="eyebrow">SELECTED PROJECTS</p>

        <h2 id="projects-heading">Things I’ve been building.</h2>

        <p className="projects-intro">
          A selection of my web applications, mobile projects, and AI
          experiments.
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
          />
        </div>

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
            <h3>No matching projects</h3>
            <p>Try another name or technology, or clear the search.</p>
          </div>
        )}
      </div>
    </section>
  )
}