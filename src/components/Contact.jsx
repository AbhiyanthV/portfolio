import useScrollReveal from '../hooks/useScrollReveal'

const links = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'abhiyanthv029@gmail.com',
    href: 'mailto:abhiyanthv029@gmail.com',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/abhiyanth-v',
    href: 'https://www.linkedin.com/in/abhiyanth-v-976558275/',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/AbhiyanthV',
    href: 'https://github.com/AbhiyanthV',
  },
  {
    icon: '📱',
    label: 'Phone',
    value: '+91 7975145617',
    href: 'tel:+917975145617',
  },
]

export default function Contact() {
  const ref = useScrollReveal()

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="reveal">
              <span className="eyebrow">// contact</span>
              <h2 className="section-title">Let's Connect</h2>
            </div>
            <p className="reveal d1">
              I'm always open to discussing new opportunities, interesting projects,
              or just a good tech conversation. Reach out — I'll get back to you.
            </p>
            <p className="reveal d2" style={{ color: 'var(--text-3)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
              Based in Karnataka, India · Open to remote opportunities
            </p>
          </div>

          <div className="contact-links">
            {links.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                className={`contact-link reveal d${i + 1}`}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <div className="cl-icon">{l.icon}</div>
                <div className="cl-info">
                  <span className="cl-label">{l.label}</span>
                  <span className="cl-value">{l.value}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
