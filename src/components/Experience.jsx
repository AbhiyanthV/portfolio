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
              <div className="exp-role">Software Engineer</div>
              <div className="exp-loc">📍 Bengaluru, India · Java, Spring Boot, MySQL</div>

              <ul className="exp-list">
                <li>
                  Designed and developed <strong>secure, high-performance backend
                  services</strong> and <strong>RESTful APIs</strong> for a UK-based
                  banking client, delivering reliable solutions for{' '}
                  <strong>6M+ customers</strong> in a distributed systems environment.
                </li>
                <li>
                  Developed and integrated backend services for Java-based{' '}
                  <strong>BFSI</strong> applications, enabling seamless communication
                  between server-side components and frontend interfaces.
                </li>
                <li>
                  Implemented automated <strong>reconciliation</strong> solutions to
                  process, match, and validate large-scale financial transactions
                  across distributed systems, ensuring data integrity, consistency,
                  and seamless financial operations.
                </li>
                <li>
                  Developed and optimized complex <strong>SQL queries</strong> and
                  database schemas, eliminating redundant multi-table joins and
                  applying query tuning techniques, reducing query latency by{' '}
                  <strong>80% (15s → 3s)</strong>.
                </li>
                <li>
                  Designed scalable <strong>microservices</strong> following{' '}
                  <strong>MVC architecture</strong> and standard design patterns,
                  supporting modular, maintainable backend systems with seamless{' '}
                  <strong>system integrations</strong>.
                </li>
                <li>
                  Participated in <strong>design discussions</strong>,{' '}
                  <strong>code reviews</strong>, and documentation, contributing to
                  team-wide engineering standards and best practices.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
