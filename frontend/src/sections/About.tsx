import './About.css'

type AboutProps = {
  name: string
  location: string
  bio: string
}

export default function About({ name, location, bio }: AboutProps) {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about-content">
        <p className="eyebrow">ABOUT ME</p>

        <h2 id="about-heading">Learning by building.</h2>

        <p className="about-intro">
          I’m <strong>{name}</strong>, based in {location}.
        </p>

        <p className="about-description">{bio}</p>
      </div>
    </section>
  )
}