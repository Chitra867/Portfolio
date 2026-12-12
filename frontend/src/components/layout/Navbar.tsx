import './Navbar.css'

export default function Navbar() {
  return (
    <header className="site-header" id="top">
      <nav className="navbar" aria-label="Main navigation">
        <a className="navbar-brand" href="#top">
          Chitra<span>.</span>
        </a>

        <div className="navbar-links">
            <a className="navbar-link" href="#about">
  About
</a>
<a className="navbar-link" href="#projects">
  Projects
</a>
          <a
            className="navbar-link"
            href="https://github.com/Chitra867"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            className="button button-primary navbar-contact"
            href="mailto:geevanthapa750@gmail.com"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}