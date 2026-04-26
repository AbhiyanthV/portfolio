import useScrollReveal from '../hooks/useScrollReveal'

const certs = [
  {
    icon: '☁️',
    iconClass: 'google',
    name: 'Google Cloud Certified Generative AI Leader',
    issuer: 'Google Cloud',
  },
  {
    icon: '🔷',
    iconClass: 'oracle',
    name: 'Oracle Cloud Generative AI Certified Professional',
    issuer: 'Oracle Corporation',
  },
]

export default function Certifications() {
  const ref = useScrollReveal()

  return (
    <section id="certifications" className="section" ref={ref}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: '56px' }}>
          <span className="eyebrow">// certifications</span>
          <h2 className="section-title">Credentials</h2>
          <p className="section-sub">
            Industry-recognized certifications in Generative AI and Cloud technologies.
          </p>
        </div>

        <div className="certs-grid">
          {certs.map((c, i) => (
            <div key={c.name} className={`card cert-card reveal d${i + 1}`}>
              <div className={`cert-icon ${c.iconClass}`}>{c.icon}</div>
              <div className="cert-body">
                <div className="cert-name">{c.name}</div>
                <div className="cert-issuer">{c.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
