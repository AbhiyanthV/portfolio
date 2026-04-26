import useScrollReveal from '../hooks/useScrollReveal'

const categories = [
  {
    label: 'Languages',
    skills: ['Java', 'JavaScript', 'Python', 'SQL'],
  },
  {
    label: 'Backend',
    skills: ['Spring Boot', 'REST APIs', 'Hibernate', 'Spring Data JPA', 'Spring Security', 'Flask'],
  },
  {
    label: 'Frontend',
    skills: ['React.js', 'HTML5', 'CSS3', 'Axios'],
  },
  {
    label: 'DevOps & Cloud',
    skills: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Maven'],
  },
  {
    label: 'Database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'H2'],
  },
  {
    label: 'Tools & Concepts',
    skills: ['Git', 'Postman', 'JWT', 'RBAC', 'OOP', 'System Design', 'Agile/Scrum'],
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
            Technologies and tools I use to build scalable, performant applications.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <div key={cat.label} className={`card skill-cat reveal d${(i % 3) + 1}`}>
              <span className="skill-cat-label">{cat.label}</span>
              <div className="skill-tags">
                {cat.skills.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
