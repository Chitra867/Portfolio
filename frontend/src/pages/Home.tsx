import About from '../sections/About'
import Projects from '../sections/Projects'
import Skills from '../sections/Skills'
export default function Home() {
  return (
    <main>
      <section className="home">
        <p className="eyebrow">
          SOFTWARE DEVELOPER · KATHMANDU, NEPAL
        </p>

        <h1>
          Hi, I’m <span>Chitra.</span>
        </h1>

        <p className="home-description">
          I build practical web applications with React, .NET, and Python.
          I enjoy turning ideas into useful digital experiences.
        </p>

        <div className="home-actions">
          <a
            className="button button-primary"
            href="mailto:geevanthapa750@gmail.com"
          >
            Get in touch
          </a>

          <a
            className="button button-secondary"
            href="https://github.com/Chitra867"
            target="_blank"
            rel="noopener noreferrer"
          >
            View my GitHub
          </a>
        </div>
      </section>

      <About
        name="Chitra Bahadur Thapa Chhetri"
        location="Kathmandu, Nepal"
        bio="I enjoy learning through real projects, solving practical problems, and building applications that help people."
      />
      <Projects/>
      <Skills />
    </main>
  )
}