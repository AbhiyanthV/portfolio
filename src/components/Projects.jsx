import useScrollReveal from '../hooks/useScrollReveal'

const projects = [
  {
    icon: '🏠',
    name: 'Rental Management System',
    desc: 'Full-stack platform with secure REST APIs built on Spring Boot and Spring Data JPA and an interactive React.js UI, following layered MVC architecture. Secured with JWT-based authentication, BCrypt password encryption, and Role-Based Access Control (RBAC), over optimized PostgreSQL schemas and queries.',
    award: null,
    tech: ['Spring Boot', 'Spring Security', 'JWT', 'React.js', 'Hibernate', 'Spring Data JPA', 'PostgreSQL'],
  },
  {
    icon: '🤖',
    name: 'Agentic AI Placement Assistant using LangGraph',
    desc: 'Agentic AI assistant built with Python, LangGraph, and Gemini Pro, implementing intelligent tool routing, prompt engineering, and LLM orchestration across SQL retrieval, resume analysis, and conversational workflows. A RAG pipeline answers natural language queries over a relational database, and a PyPDF2 + Gemini Pro module handles JD matching, AI-based ATS scoring, skill-gap analysis, and resume optimization.',
    award: null,
    tech: ['Python', 'Flask', 'LangGraph', 'Gemini Pro', 'RAG', 'NLP', 'PyPDF2'],
  },
]

export default function Projects() {
  const ref = useScrollReveal()

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// projects</span>
          <h2 className="section-title">What I've Built</h2>
          <p className="section-sub">
            Full-stack projects spanning enterprise Java and applied AI.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={p.name} className={`card project-card reveal d${i + 1}`}>
              <div className="proj-icon">{p.icon}</div>
              <div className="proj-name">{p.name}</div>
              <p className="proj-desc">{p.desc}</p>
              {p.award && (
                <div className="proj-award">{p.award}</div>
              )}
              <div className="proj-tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
