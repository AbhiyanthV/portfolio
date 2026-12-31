
import useScrollReveal from '../hooks/useScrollReveal'

const achievements = [
  {
    icon: '🏆',
    title: 'On the Spot Award',
    description: 'Recognized for outstanding contributions and timely delivery.',
    category: 'Award · August 2026',
  },
  {
    icon: '⭐',
    title: 'Star of the Month Award',
    description: 'Recognized for consistent performance and valuable contributions.',
    category: 'Award · August 2025',
  },
  {
    icon: '🚀',
    title: 'Special Initiative Award',
    description: 'Recognized for contributions to special initiatives and project success.',
    category: 'Award · September 2026',
  },
  {
    icon: '💡',
    title: 'Platform Enhancement',
    description: (
      <>
        Implemented <strong>10 new features</strong>, contributing to improved
        user engagement and satisfaction.
      </>
    ),
    category: 'Feature Development',
  },
  {
    icon: '⚡',
    title: 'Quality & Reliability Improvement',
    description: (
      <>
        Reduced overall defect rates by <strong>25%</strong> through proactive
        defect resolution and quality assurance.
      </>
    ),
    category: 'Quality Engineering',
  },

  {
    icon: '💼',
    title: 'Mutual Fund Platform Launch',
    description:
      'Contributed to the successful launch of the Mutual Fund Platform, receiving positive stakeholder feedback.',
    category: 'Project Delivery',
  },
  {
    icon: '🏦',
    title: 'Enterprise Banking Solutions',
    description: (
      <>
        Delivered <strong>10–15 REST API endpoints</strong> using Java 17 and
        Spring Boot microservices for a UK banking client serving{' '}
        <strong>6M+ customers</strong>.
      </>
    ),
    category: 'Backend Engineering',
  },
  {
    icon: '🤖',
    title: 'Agentic AI Development',
    description:
      'Built AI-powered applications using Python, LangGraph, Gemini Pro, and RAG, integrating intelligent tool routing and document retrieval.',
    category: 'AI / GenAI',
  },
]
export default function Achievements() {
  const ref = useScrollReveal()

  return (
    
    
    <section id="achievements" className="section" ref={ref}>

      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// achievements</span>
          <h2 className="section-title">Milestones & Impact</h2>
          <p className="section-sub">
            Key accomplishments, measurable improvements,
            and contributions throughout my professional journey.
          </p>
        </div>

        <div className="projects-grid">
          {achievements.map((item, i) => (
            <div
              key={item.title}
              className={`card project-card reveal d${(i % 3) + 1}`}
            >
              <div className="proj-icon">{item.icon}</div>

              <div className="proj-name">{item.title}</div>

              <p className="proj-desc">{item.description}</p>

              <div className="proj-tags">
                <span className="tag">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import useScrollReveal from '../hooks/useScrollReveal'

const achievements = [
  {
    icon: '🏆',
    title: 'On the Spot Award',
    description: 'Recognized for outstanding contributions and timely delivery.',
    category: 'Award · August 2026',
  },
  {
    icon: '⭐',
    title: 'Star of the Month Award',
    description: 'Recognized for consistent performance and valuable contributions.',
    category: 'Award · August 2025',
  },
  {
    icon: '🚀',
    title: 'Special Initiative Award',
    description: 'Recognized for contributions to special initiatives and project success.',
    category: 'Award · September 2026',
  },
  {
    icon: '💡',
    title: 'Platform Enhancement',
    description: (
      <>
        Implemented <strong>10 new features</strong>, contributing to improved
        user engagement and satisfaction.
      </>
    ),
    category: 'Feature Development',
  },
  {
    icon: '⚡',
    title: 'Quality & Reliability Improvement',
    description: (
      <>
        Reduced overall defect rates by <strong>25%</strong> through proactive
        defect resolution and quality assurance.
      </>
    ),
    category: 'Quality Engineering',
  },

  {
    icon: '💼',
    title: 'Mutual Fund Platform Launch',
    description:
      'Contributed to the successful launch of the Mutual Fund Platform, receiving positive stakeholder feedback.',
    category: 'Project Delivery',
  },
  {
    icon: '🏦',
    title: 'Enterprise Banking Solutions',
    description: (
      <>
        Delivered <strong>10–15 REST API endpoints</strong> using Java 17 and
        Spring Boot microservices for a UK banking client serving{' '}
        <strong>6M+ customers</strong>.
      </>
    ),
    category: 'Backend Engineering',
  },
  {
    icon: '🤖',
    title: 'Agentic AI Development',
    description:
      'Built AI-powered applications using Python, LangGraph, Gemini Pro, and RAG, integrating intelligent tool routing and document retrieval.',
    category: 'AI / GenAI',
  },
]
export default function Achievements() {
  const ref = useScrollReveal()

  return (
    
    
    <section id="achievements" className="section" ref={ref}>

      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// achievements</span>
          <h2 className="section-title">Milestones & Impact</h2>
          <p className="section-sub">
            Key accomplishments, measurable improvements,
            and contributions throughout my professional journey.
          </p>
        </div>

        <div className="projects-grid">
          {achievements.map((item, i) => (
            <div
              key={item.title}
              className={`card project-card reveal d${(i % 3) + 1}`}
            >
              <div className="proj-icon">{item.icon}</div>

              <div className="proj-name">{item.title}</div>

              <p className="proj-desc">{item.description}</p>

              <div className="proj-tags">
                <span className="tag">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
