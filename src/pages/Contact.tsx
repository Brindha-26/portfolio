const ProfilePic = () => (
  <img src="/images/photo.jpeg" alt="Profile" className="contact-profile-img" />
)

const langs = ['Tamil (Native)', 'English (Professional)']

export default function Contact() {
  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Contact</div>
          <h1 className="sec-title">Let's <em>Connect</em></h1>
          <p className="sec-sub">
            I'm always open to new opportunities, collaborations, or just a chat.
            Reach out and let's build something great together.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <div className="cc-title">📧 Email</div>
              <div className="cc-desc">Drop me a line anytime.</div>
              <a href="mailto:brindham2608@gmail.com" className="cc-btn">Send Email &rarr;</a>
              <a href="mailto:brindham2608@gmail.com" className="cc-link">brindham2608@gmail.com</a>
            </div>
            <div className="contact-card">
              <div className="cc-title">💼 LinkedIn</div>
              <div className="cc-desc">Let's connect professionally.</div>
              <a href="https://www.linkedin.com/in/brindha-m-9b6124359" className="cc-btn" target="_blank" rel="noopener noreferrer">
                View Profile &rarr;
              </a>
            </div>
            <div className="contact-card">
              <div className="cc-title">🐙 GitHub</div>
              <div className="cc-desc">Check out my open source work.</div>
              <a href="https://github.com/brindha04" className="cc-btn" target="_blank" rel="noopener noreferrer">
                See Repos &rarr;
              </a>
            </div>
            <div className="contact-card">
              <div className="cc-title">📄 Resume</div>
              <div className="cc-desc">Download my latest resume.</div>
              <a href="/BRINDHA_resume.pdf" className="cc-btn" target="_blank" rel="noopener noreferrer">
                Download &darr;
              </a>
            </div>
          </div>
          <div>
            <div className="contact-illustration">
              <ProfilePic />
            </div>
            <div className="contact-info" style={{ marginTop: '2rem' }}>
              <h3>Languages</h3>
              <div className="langs">
                {langs.map(l => <span key={l} className="lang-tag">{l}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
