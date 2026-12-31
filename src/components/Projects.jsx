
import useScrollReveal from '../hooks/useScrollReveal'

const projects = [
  {
    icon: '🏠',
    name: 'Rental Management System',
    points: [
      'Developed a full-stack rental management platform with secure REST APIs using Spring Boot, Spring Data JPA, and an interactive React.js UI.',
      'Implemented layered MVC architecture to ensure modularity, maintainability, and separation of concerns.',
      'Integrated JWT-based authentication, BCrypt password encryption, and Role-Based Access Control (RBAC) using Spring Security.',
      'Designed and optimized PostgreSQL schemas and SQL queries for efficient data management.',
    ],
    award: null,
    tech: [
      'Spring Boot',
      'Spring Security',
      'JWT',
      'React.js',
      'Hibernate',
      'Spring Data JPA',
      'PostgreSQL',
    ],
  },
  {
    icon: '🤖',
    name: 'Agentic AI Placement Assistant using LangGraph',
    points: [
      'Built an agentic AI assistant using Python, LangGraph, and Gemini Pro, implementing intelligent tool routing, prompt engineering, and LLM orchestration.',
      'Developed a RAG pipeline enabling natural language queries over relational databases through SQL retrieval.',
      'Integrated resume analysis and job description matching using PyPDF2 and Gemini Pro.',
      'Implemented AI-based ATS scoring, skill-gap analysis, and resume optimization to assist candidates in improving their profiles.',
    ],
    award: null,
    tech: [
      'Python',
      'Flask',
      'LangGraph',
      'Gemini Pro',
      'RAG',
      'NLP',
      'PyPDF2',
    ],
  },
  {
    icon: '🧠',
    name: 'Privy AI – AI-Powered Knowledge Assistant',
    points: [
      'Developed an AI-powered knowledge assistant using Python, FastAPI, LangGraph, and RAG to retrieve answers from approved technical documentation.',
      'Implemented document ingestion, text chunking, semantic retrieval, and context-grounded LLM responses to reduce unsupported answers.',
      'Orchestrated LangGraph workflows for retrieval, answer generation, source attribution, and fallback handling.',
      'Built Python REST APIs integrating LLM services with structured outputs and response validation for reliable document-based question answering.',
    ],
    award: null,
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'RAG',
      'LLMs',
      'Semantic Search',
      'SQL',
    ],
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
            Full-stack applications, enterprise Java systems,
            and AI-powered solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={p.name}
              className={`card project-card reveal d${i + 1}`}
            >
              <div className="proj-icon">{p.icon}</div>

              <div className="proj-name">{p.name}</div>

              <ul className="proj-desc">
                {p.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>

              {p.award && (
                <div className="proj-award">{p.award}</div>
              )}

              <div className="proj-tags">
                {p.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
