export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">&lt;RR /&gt;</span>
        <p className="footer-copy">
          Built with <span>♥</span> using React · © {new Date().getFullYear()} Rahul Ranjan
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {['home', 'about', 'skills', 'projects'].map(id => (
            <span
              key={id}
              onClick={() => scrollTo(id)}
              style={{ color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer', textTransform: 'capitalize' }}
            >
              {id}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
