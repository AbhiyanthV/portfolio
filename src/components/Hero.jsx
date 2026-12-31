import { useEffect, useRef } from 'react'

const floatingBadges = [
  { label: 'Java',        top: '8%',   left: '-1%',  delay: '0s'    },
  { label: 'Spring Boot', top: '22%',  left: '96%',   delay: '0.6s'  },
  { label: 'React.js',    top: '62%',  left: '100%',  delay: '1.2s'  },
  { label: 'Docker',      top: '78%',  left: '-8%',   delay: '0.9s'  },
  { label: 'AWS',         top: '30%',  left: '-13%',  delay: '1.8s'  },
  { label: 'PostgreSQL',  top: '90%',  left: '60%',   delay: '0.3s'  },
  { label: 'Kubernetes',  top: '5%',   left: '55%',   delay: '1.5s'  },
  { label: 'Pyhton',  top: '45%',   left: '85%',   delay: '1s'  },
  { label: 'GenAi',  top: '47%',   left: '3%',   delay: '1s'  },
]

const codeLines = [
  { indent: 0, text: 'const developer = {',      color: 'var(--text-2)' },
  { indent: 1, text: 'name:',   val: '"Abhiyanth V"',     color: 'var(--cyan)'   },
  { indent: 1, text: 'role:',   val: '"Software Engineer"', color: 'var(--indigo)' },
  { indent: 1, text: 'company:', val: '"TCS"',             color: 'var(--violet)' },
  { indent: 1, text: 'domain:', val: '"BFSI"',             color: 'var(--cyan)'   },
  { indent: 1, text: 'exp:',    val: '"2 years"',        color: 'var(--emerald)'   },
  { indent: 1, text: 'stack:',  val: '["Java", "SpringBoot", "React","Python","LLM","GenAI"]', color: 'var(--amber)' },
  { indent: 0, text: '}',                                  color: 'var(--text-2)' },
]

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const t = setTimeout(() => el.classList.add('visible'), 120)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>

      <div className="container">
        <div className="hero-layout reveal" ref={ref}>

          {/* ── Left: text ── */}
          <div className="hero-content">
            <div className="hero-label">Software Developer</div>

            <h1 className="hero-name">Abhiyanth V</h1>

            <div className="hero-role">
              Software Engineer
              <span className="at"> @ </span>
              <span className="co">Tata Consultancy Services</span>
            </div>

            <p className="hero-desc">
              Designing <strong style={{ color: 'var(--text-1)' }}>secure, scalable backend services</strong> and
              RESTful APIs with Java and Spring Boot in a distributed systems
              environment — delivering solutions for 6M+ banking customers.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects <span>→</span>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in Touch
              </a>
            </div>
          </div>

          {/* ── Right: graphic ── */}
          <div className="hero-graphic">
            {/* glow ring */}
            <div className="glow-ring" />
            <div className="glow-ring glow-ring-2" />

            {/* terminal card */}
            <div className="terminal-card">
              <div className="terminal-bar">
                <span className="t-dot td-red" />
                <span className="t-dot td-yellow" />
                <span className="t-dot td-green" />
                <span className="t-filename">developer.js</span>
              </div>
              <div className="terminal-body">
                {codeLines.map((line, i) => (
                  <div key={i} className="code-line" style={{ animationDelay: `${0.4 + i * 0.08}s` }}>
                    <span className="line-num">{i + 1}</span>
                    <span style={{ paddingLeft: line.indent ? '1.2em' : 0 }}>
                      {line.indent ? (
                        <>
                          <span style={{ color: 'var(--text-3)' }}>{line.text} </span>
                          <span style={{ color: line.color }}>{line.val}</span>
                          {i < codeLines.length - 1 && i > 0 && <span style={{ color: 'var(--text-3)' }}>,</span>}
                        </>
                      ) : (
                        <span style={{ color: line.color }}>{line.text}</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* status bar */}
              <div className="terminal-status">
                <span className="status-dot" />
                <span>ready</span>
                <span className="status-sep">·</span>
                <span>JavaScript</span>
              </div>
            </div>

            {/* floating badges */}
            {floatingBadges.map((b) => (
              <div
                key={b.label}
                className="float-badge"
                style={{ top: b.top, left: b.left, animationDelay: b.delay }}
              > 
                {b.label}
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-mouse" />
        <span>scroll</span>
      </div>
    </section>
  )
}
