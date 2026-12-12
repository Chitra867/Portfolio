import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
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

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}