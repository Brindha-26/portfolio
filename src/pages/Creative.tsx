const images = [
  { src: '/images/draw.jpeg' },
  { src: '/images/mehandi.jpeg' },
  { src: '/images/mehandi2.jpeg' },
]

export default function Creative() {
  return (
    <div className="page">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Creative Corner</div>
          <h1 className="sec-title">The Creative Side of <em>Me</em></h1>
          <p className="sec-sub">
            Beyond coding, I enjoy expressing my creativity through pencil sketching
            and mehndi art. Sketching has improved my observation skills, patience,
            and attention to detail, while mehndi designing allows me to transform
            creativity into intricate and meaningful patterns.
          </p>
          <p className="sec-sub" style={{ marginTop: '1rem' }}>
            These creative pursuits have strengthened my focus, precision, and
            artistic thinking. They remind me that every great creation — whether
            it's a drawing, a design, or a software project — begins with imagination
            and careful craftsmanship.
          </p>
        </div>
        <div className="creative-grid">
          {images.map((img, i) => (
            <div key={i} className="creative-card">
              <div className="creative-img-wrap">
                <img src={img.src} alt="" loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
