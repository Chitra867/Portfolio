import { profile } from '../../data/profile'
import './Footer.css'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <a className="footer-brand" href="#top">
          {profile.displayName}<span>.</span>
        </a>

        <p>© {currentYear} {profile.displayName}</p>

        <nav className="footer-links" aria-label="Footer navigation">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href={`mailto:${profile.email}`}>
            Email
          </a>
        </nav>
      </div>
    </footer>
  )
}