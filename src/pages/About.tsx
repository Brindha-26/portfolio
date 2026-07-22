import { Link } from 'react-router-dom'

const ProfilePic = () => (
  <img src="/images/photo.jpeg" alt="Profile" className="about-profile-img" />
)

const experiences = [
  { title: 'Java Software Developer Intern', sub: 'Judah Code Technologies', year: '1 Month',
    desc: 'Worked on Java-based software development, contributing to real-world projects and gaining hands-on experience in enterprise application development.' },
  { title: 'Web Development Intern', sub: 'Litz Tech', year: '1 Month',
    desc: 'Worked on web development projects, gaining hands-on experience in building and maintaining web applications.' },
]

interface EduItem { title: string; sub: string; year: string; desc: string; tags: string[] }
interface ExpItem { title: string; sub: string; year: string; desc: string }

const education: EduItem[] = [
  { title: 'B.Tech IT (Honors)', sub: 'Government College of Engineering – Erode', year: '2023–2027',
    desc: 'CGPA: 8.47 / 10', tags: ['Data Structures', 'Web Dev', 'DBMS', 'Python'] },
  { title: 'Higher Secondary School (12th)', sub: 'Akash Vidya Bhavan Matric. Hr. Sec. School', year: '',
    desc: 'Maths-Bio group | Percentage: 84%', tags: [] },
]

const certs = [
  { name: 'Java Programming Fundamentals', org: 'Infosys', score: '', icon: '☕' },
  { name: 'ChatGPT for Coders', org: 'Simplilearn', score: '', icon: '🤖' },
  { name: 'Prompt Engineering', org: 'Simplilearn', score: '', icon: '📝' },
  { name: 'Industry 4.0 & IIoT', org: 'NPTEL', score: '83%', icon: '🏭' },
  { name: 'Sora-AI for Beginners', org: 'Simplilearn', score: '', icon: '🤖' },
  { name: 'Human Computer Interaction', org: 'NPTEL', score: '94%', icon: '💻' },
]

export default function About() {
  return (
    <div className="page">
      <div className="container">
        {/* Intro */}
        <div className="about-intro">
          <div className="about-avatar-wrap">
            <div className="about-avatar"><ProfilePic /></div>
          </div>
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              I'm a <span className="highlight">B.Tech IT student</span> at
              Government College of Engineering – Erode, passionate about building
              modern web applications and solving real-world problems through code.
            </p>
            <p>
              Experienced in <span className="highlight">Python</span>,{' '}
              <span className="highlight">React</span>, and <span className="highlight">Flask</span>,
              with a growing interest in full-stack development. Outside of coding,
              I enjoy <span className="highlight">drawing</span> and playing{' '}
              <span className="highlight">mind-relaxing games</span>.
            </p>
            <Link to="/contact" className="btn btn-fill" style={{ marginTop: '.5rem' }}>
              Get in Touch &rarr;
            </Link>
          </div>
        </div>

        {/* Education & Experience */}
        <div className="section-header">
          <div className="eyebrow">Timeline</div>
          <h2 className="sec-title">Education & <em>Experience</em></h2>
        </div>
        <div className="timeline">
          {(education as (EduItem | ExpItem)[]).concat(experiences).map((e, i) => (
            <div key={i} className="tl-item">
              <div className="tl-dot" />
              <div className="tl-card">
                <div className="tl-head">
                  <div>
                    <div className="tl-title">{e.title}</div>
                    <div className="tl-sub">{(e as EduItem).sub}</div>
                  </div>
                  <span className="tl-badge">{e.year}</span>
                </div>
                <div className="tl-desc">{e.desc}</div>
                {'tags' in e && (
                  <div className="tl-tags">
                    {(e as EduItem).tags.map(t => <span key={t} className="tl-tag">{t}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="section-header">
          <div className="eyebrow">Credentials</div>
          <h2 className="sec-title">Certifications</h2>
        </div>
        <div className="cert-grid">
          {certs.map(c => (
            <div key={c.name} className="cert-card">
              <span className="cert-icon">{c.icon}</span>
              <div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-org">{c.org}</div>
                <div className="cert-score">{c.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
