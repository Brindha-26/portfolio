import { Link } from 'react-router-dom'

const HeroSvg = () => (
  <img src="/images/photo.jpeg" alt="Profile" className="hero-profile-img" />
)

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Web Developer | Python Full Stack
          </div>
          <h1>
            <span className="hi">Hi, I'm</span>
            Brindha M
          </h1>
          <p className="hero-sub">
            A B.Tech IT student passionate about building modern web
            applications with React, Python, and a love for clean design.
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="btn btn-fill">
              View Projects &rarr;
            </Link>
            <Link to="/about" className="btn btn-ghost">
              About Me
            </Link>
          </div>
          <div className="hero-stats">
            {[
              { n: '3+', l: 'Projects' },
              { n: '5', l: 'Certifications' },
              { n: '5+', l: 'Technologies' },
            ].map(s => (
              <div key={s.l} className="hero-stat">
                <div className="hero-stat-n">{s.n}</div>
                <div className="hero-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-illustration">
            <div className="il-svg"><HeroSvg /></div>
          </div>
        </div>
      </div>
    </section>
  )
}
