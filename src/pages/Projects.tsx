import { Link } from 'react-router-dom'

export interface Project {
  id: string
  icon: string
  title: string
  desc: string
  tech: string[]
  img: string
  details: string[]
}

export const projects: Project[] = [
  { id: 'ebook-to-audio', icon: '📖', title: 'Convert E-Book to Audio',
    desc: 'Flask-based web app to convert PDF e-books to high-quality MP3 audio using gTTS and PyPDF2. Supports 13+ languages including English, Tamil, Hindi, and Spanish.',
    tech: ['Flask','Python','PyPDF2','gTTS'],
    img: '/images/ebook.jpg',
    details: [
      'Upload any PDF e-book through a clean web interface',
      'Extracts text content using PyPDF2 with page-wise processing',
      'Converts extracted text to natural-sounding MP3 audio via Google Text-to-Speech (gTTS)',
      'Supports 13+ languages — English, Tamil, Hindi, Spanish, and more',
      'Simple, responsive UI built with Flask templates and CSS',
      'Download the generated audio file instantly after conversion',
    ] },
  { id: 'online-examination', icon: '🔒', title: 'Online Secure Examination',
    desc: 'AI-powered secure exam system with RSA/AES encryption, OTP email verification, real-time proctoring (face tracking, noise detection, tab-switch monitoring), and automated certificate generation.',
    tech: ['Flask','Python','MySQL','RSA/AES'],
    img: '/images/online.jpg',
    details: [
      'End-to-end encrypted exam content using RSA and AES algorithms',
      'OTP-based email verification for candidate authentication',
      'Admin panel for creating, scheduling, and managing tests',
      'Real-time proctoring with face tracking via webcam',
      'Noise detection and tab-switch monitoring to prevent cheating',
      'Automated scoring with instant result display',
      'Digital certificate generation upon successful completion',
    ] },
  { id: 'web-drawing', icon: '🎨', title: 'Web-Based Drawing',
    desc: 'Full-stack digital drawing app with HTML5 Canvas API, custom flood fill algorithm, undo/redo system, interactive SVG coloring templates, and PNG save/gallery features.',
    tech: ['Flask','Python','Canvas API','SVG'],
    img: '/images/image.jpg',
    details: [
      'Custom-built drawing tools including pencil, brush, shapes, and eraser',
      'Flood fill algorithm for interactive coloring experiences',
      'Robust undo/redo system supporting unlimited history steps',
      'SVG coloring templates with pre-designed patterns to color in',
      'Save drawings as PNG files with persistent storage on the server',
      'Gallery page to browse, view, and re-edit previous creations',
      'Responsive toolbar with real-time brush size, color, and opacity controls',
    ] },
]

export default function Projects() {
  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Portfolio</div>
          <h1 className="sec-title">My <em>Projects</em></h1>
          <p className="sec-sub">
            A collection of projects that showcase my skills in building modern,
            responsive web applications with clean architecture.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map(p => (
            <div key={p.title} className="proj-card">
              <div className="proj-thumb">
                <img src={p.img} alt={p.title} className="proj-thumb-img" />
              </div>
              <div className="proj-body">
                <div className="proj-icon">{p.icon}</div>
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>
                <div className="proj-tech">
                  {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <Link to={`/projects/${p.id}`} className="proj-link">
                  View Details &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
