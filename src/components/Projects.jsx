import useScrollReveal from '../hooks/useScrollReveal'

const projects = [
  {
    icon: '🏠',
    name: 'Rental Management System',
    desc: 'Full-stack platform for property listing and booking with JWT-based authentication, BCrypt encryption, and role-based access control for USER and ADMIN roles.',
    award: null,
    tech: ['Spring Boot', 'Spring Security', 'JWT', 'React.js', 'Hibernate', 'Spring Data JPA', 'PostgreSQL'],
  },
  {
    icon: '🤖',
    name: 'AI Chatbot for Placement Activity',
    desc: 'NLP-powered chatbot handling placement queries and resume analysis with job role prediction and resume improvement suggestions at 80–90% accuracy. Deployed for internal college use.',
    award: '🏆 Best Project — College Exhibition',
    tech: ['Python', 'Flask', 'Gemini Pro', 'PyPDF2', 'NLP'],
  },
  {
    icon: '💪',
    name: 'Fitness Club Management System',
    desc: 'Interactive web application with scalable REST APIs, responsive UI, and MongoDB-backed data management with optimized schemas for efficient retrieval.',
    award: null,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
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
            A selection of full-stack projects spanning enterprise Java, AI, and web development.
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
