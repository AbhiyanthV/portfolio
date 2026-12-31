
import useScrollReveal from '../hooks/useScrollReveal'

const categories = [
  {
    label: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Backend',
    skills: [
      'Spring Boot',
      'Microservices',
      'RESTful APIs',
      'FastAPI',
      'Flask',
      'Hibernate',
      'JPA',
      'Spring MVC',
    ],
  },
  {
    label: 'AI / Generative AI',
    skills: [
      'LangChain',
      'LangGraph',
      'RAG',
      'LLMs',
      'Prompt Engineering',
      'AI Agents',
      'Agentic AI',
      'Gemini Pro',
      'Semantic Search',
      'Vector Embeddings',
      'NLP',
    ],
  },
  {
    label: 'Frontend',
    skills: ['Angular', 'React.js', 'HTML5', 'CSS3'],
  },
  {
    label: 'DevOps / Cloud',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'CI/CD'],
  },
  {
    label: 'Database',
    skills: [
      'MySQL',
      'PostgreSQL',
      'Oracle',
      'MongoDB',
      'SQL Optimization',
    ],
  },
  {
    label: 'Security',
    skills: ['JWT', 'RBAC', 'BCrypt', 'Spring Security'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'Maven', 'Postman', 'VS Code'],
  },
  {
    label: 'CS Fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'OOP',
      'Operating Systems',
      'System Design',
      'Design Patterns',
      'SOLID Principles',
    ],
  },
]

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// skills</span>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-sub">
            Technologies and tools I use to build scalable
            applications and AI-powered solutions.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className={`card skill-cat reveal d${(i % 3) + 1}`}
            >
              <span className="skill-cat-label">{cat.label}</span>
              <div className="skill-tags">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-pill">
                    {s}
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
