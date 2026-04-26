import useScrollReveal from '../hooks/useScrollReveal'

const stats = [
  { number: '6M+', label: 'Customers served via BFSI platform' },
  { number: '80%', label: 'Query latency reduction (15s → 3s)' },
  { number: '1.4+', label: 'Years of enterprise Java experience' },
  { number: '8.49', label: 'CGPA — B.E. Computer Science' },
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
              I'm a <strong>Java Developer at Tata Consultancy Services</strong>, working
              in the BFSI domain on backend systems that power real-world banking
              experiences for millions of users across the UK.
            </p>

            <p className="about-bio reveal d2">
              I thrive on <strong>performance optimization</strong> — from eliminating
              redundant database joins to designing clean API contracts. My work
              is grounded in Agile principles and a deep respect for code that
              scales.
            </p>

            <p className="about-bio reveal d3">
              When I'm not writing Spring Boot services, I'm exploring AI and cloud
              technologies — holding certifications from both{' '}
              <strong>Google Cloud</strong> and <strong>Oracle Cloud</strong> in
              Generative AI.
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
