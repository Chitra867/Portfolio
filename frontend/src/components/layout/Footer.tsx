import './Footer.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <a className="footer-brand" href="#top">
          Chitra Thapa<span>.</span>
        </a>

        <p>© {currentYear} Chitra Thapa</p>

        <nav className="footer-links" aria-label="Footer navigation">
          <a
            href="https://github.com/Chitra867"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:geevanthapa750@gmail.com">
            Email
          </a>
        </nav>
      </div>
    </footer>
  )
}