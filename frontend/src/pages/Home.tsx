import { profile } from '../data/profile'
import About from '../sections/About'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <main>
      <section className="home">
        <p className="eyebrow">
          {profile.role.toUpperCase()} · {profile.location.toUpperCase()}
        </p>

        <h1>
          Hi, I’m <span>{profile.firstName}.</span>
        </h1>

        <p className="home-description">{profile.introduction}</p>

        <div className="home-actions">
          <a className="button button-primary" href="#contact">
            Get in touch
          </a>

          <a
            className="button button-secondary"
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View my GitHub
          </a>
        </div>
      </section>

      <About
        name={profile.fullName}
        location={profile.location}
        bio={profile.bio}
      />

      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}