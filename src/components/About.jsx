import useScrollReveal from '../hooks/useScrollReveal'

const stats = [
  { number: '6M+', label: 'Customers served via BFSI platform' },
  { number: '80%', label: 'Query latency reduction (15s → 3s)' },
  { number: '1.5+', label: 'Years of enterprise Java experience' },
  { number: '8.47', label: 'CGPA — B.E. Computer Science' },
]

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <div className="reveal">
              <span className="eyebrow">// about.me</span>
              <h2 className="section-title">Who I Am</h2>
            </div>

            <p className="about-bio reveal d1">
              I'm a <strong>Java developer with nearly 2 years of experience</strong> in
              designing and developing secure, scalable backend services and RESTful APIs using
              Java and Spring Boot, with hands-on experience in frontend development
              using React.js and a strong foundation in SQL, distributed systems, and
              system integrations.
            </p>

            <p className="about-bio reveal d2">
              I work across <strong>Agile/Scrum</strong> and the full SDLC — requirement
              analysis, software design, REST API development, code reviews, CI/CD,
              performance optimization, and cross-functional collaboration to deliver
              reliable, high-quality software solutions.
            </p>

            <p className="about-bio reveal d3">
              Alongside enterprise backend work, I explore AI and cloud technologies —
              holding Generative AI certifications from both{' '}
              <strong>Google Cloud</strong> and <strong>Oracle Cloud</strong>.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((s, i) => (
              <div
                key={s.number}
                className={`stat-card reveal d${i + 1}`}
              >
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
