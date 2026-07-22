import { useParams, Link } from 'react-router-dom'
import { projects, type Project } from './Projects'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project: Project | undefined = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="page">
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>Project not found</h2>
          <Link to="/projects" className="btn btn-fill">Back to Projects</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container">
        <Link to="/projects" className="back-link">&larr; Back to Projects</Link>
        <div className="detail-header">
          <span className="detail-icon">{project.icon}</span>
          <div>
            <div className="eyebrow">Project Details</div>
            <h1 className="sec-title">{project.title}</h1>
          </div>
        </div>
        <div className="detail-card">
          <p className="detail-desc">{project.desc}</p>
          <div className="detail-tech">
            {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
        <div className="detail-card">
          <h2 className="detail-heading">End-to-End Functionality</h2>
          <ul className="detail-list">
            {project.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
