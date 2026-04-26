import useScrollReveal from '../hooks/useScrollReveal'

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// experience</span>
          <h2 className="section-title">Where I've Worked</h2>
          <p className="section-sub">
            Building enterprise-grade backend systems in the BFSI sector.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-dot" />

          <div className="reveal d1">
            <div className="card exp-card">
              <div className="exp-header">
                <div className="exp-company">Tata Consultancy Services</div>
                <div className="exp-badge">Dec 2024 — Present</div>
              </div>
              <div className="exp-role">Java Developer</div>
              <div className="exp-loc">📍 Bengaluru, India · BFSI Domain</div>

              <ul className="exp-list">
                <li>
                  Designed and developed <strong>RESTful APIs</strong> and backend
                  services for a UK-based banking client in a cross-functional Agile
                  team, serving <strong>6M+ customers</strong>.
                </li>
                <li>
                  Managed the complete <strong>SDLC</strong> — requirement analysis,
                  development, testing, and deployment — in an Agile environment.
                </li>
                <li>
                  Optimized database performance by eliminating redundant multi-table
                  joins and applying query tuning techniques, reducing query latency
                  by <strong>80% (15s → 3s)</strong> and significantly improving API
                  response time.
                </li>
                <li>
                  Collaborated with cross-functional teams and stakeholders to
                  translate business requirements into efficient backend solutions.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
