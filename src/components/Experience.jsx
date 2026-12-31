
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
            Building scalable backend systems and AI-powered
            enterprise solutions.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-dot" />

          {/* Java / BFSI Experience */}
          <div className="reveal d1">
            <div className="card exp-card">
              <div className="exp-header">
                <div className="exp-company">
                  Tata Consultancy Services
                </div>
                <div className="exp-badge">
                  Dec 2025 - Present
                </div>
              </div>

              <div className="exp-role">Software Developer</div>

              <div className="exp-loc">
                📍 Bengaluru, India · Java 17, Spring Boot,
                Microservices, Oracle, MySQL, SQL
              </div>

              <ul className="exp-list">
                <li>
                  Delivered <strong>10–15 REST API endpoints </strong> 
                  as Java 17 and Spring Boot microservices for a
                  UK-based banking client serving
                  <strong> 6M+ customers </strong>, applying OOP,
                  design patterns, and Java 8+ features, with
                  unit testing and code reviews.
                </li>

                <li>
                  Owned <strong>1–2 modules end to end </strong>
                  within Agile sprints, participating in
                  requirements gathering, design discussions,
                  development, and production support.
                </li>

                <li>
                  Reduced SQL query latency by <strong>80%
                  (15s → 3s) </strong> by debugging production
                  performance issues, eliminating redundant
                  joins, and optimizing queries and database
                  schemas across Oracle and MySQL.
                </li>

                <li>
                  Restored data consistency in a production
                  transaction flow by implementing in-session
                  database verification after updates, ensuring
                  every modification was confirmed before
                  reporting success and resolving issues caused
                  by cache and network failures.
                </li>

                <li>
                  Automated daily, weekly, and monthly financial
                  transaction <strong> reconciliation </strong>
                  across distributed systems through matching
                  and validation logic, ensuring transaction
                  accuracy and data consistency.
                </li>

                <li>
                  Enhanced Java-based <strong>BFSI platform </strong>
                  capabilities by implementing <strong>10 new
                  features </strong> and managing multiple
                  client-driven Change Requests (CRs).
                </li>

                <li>
                  Resolved critical QA defects through debugging
                  and root cause analysis, contributing to a
                  <strong> 25% reduction in overall defect
                  rates</strong>.
                </li>

                <li>
                  Collaborated with cross-functional teams,
                  participated in code reviews, sprint planning,
                  and retrospectives, and contributed to the
                  successful launch of the
                  <strong> Mutual Fund Platform</strong>.
                </li>
              </ul>
            </div>
          </div>
  <br></br>
          {/* Python / GenAI Experience */}
          <div className="reveal d2">
            <div className="card exp-card">
              <div className="exp-header">
                <div className="exp-company">
                  Tata Consultancy Services
                </div>
                <div className="exp-badge">
                  Dec 2024 — Dec 2025
                </div>
              </div>
            

              <div className="exp-role">Software Engineer</div>

              <div className="exp-loc">
                📍 Bengaluru, India · Python, FastAPI,
                LangGraph, RAG, SQL
              </div>

              <ul className="exp-list">
                <li>
                  Developed an <strong> AI-powered knowledge
                  assistant </strong> using Python, LangGraph,
                  and RAG, enabling users to retrieve answers
                  from approved technical documentation, and
                  tested workflows against representative and
                  unsupported queries to improve reliability.
                </li>

                <li>
                  Implemented document-grounded question
                  answering with document ingestion, text
                  chunking, semantic retrieval, and
                  context-grounded LLM responses, reducing
                  unsupported answers.
                </li>

                <li>
                  Orchestrated <strong> LangGraph workflows</strong>
                  covering retrieval, answer generation,
                  source attribution, and fallback handling
                  to keep responses grounded in available
                  documents.
                </li>

                <li>
                  Built <strong> Python REST APIs</strong>
                  integrating LLM services with structured
                  outputs and response validation for
                  document-based question answering.
                </li>

                
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
