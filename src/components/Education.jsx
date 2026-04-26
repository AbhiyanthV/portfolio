import useScrollReveal from '../hooks/useScrollReveal'

export default function Education() {
  const ref = useScrollReveal()

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="card edu-card reveal d1">
          <div className="edu-icon">🎓</div>
          <div className="edu-info">
            <div className="edu-degree">
              Bachelor of Engineering — Computer Science
            </div>
            <div className="edu-school">
              JSS Academy of Technical Education, Bengaluru
            </div>
            <div className="edu-meta">
              <span className="edu-meta-item">📅 2020 – 2024</span>
              <span className="edu-meta-item">📍 Bengaluru, Karnataka</span>
              <span className="cgpa-badge">CGPA: 8.49 / 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
