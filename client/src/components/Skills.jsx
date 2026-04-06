import { useEffect, useRef, useState } from 'react'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'DevOps & Tools' },
]

const techs = [
  // Frontend
  { name: 'React.js', icon: '⚛️', color: '#61dafb', cat: 'frontend', level: 'Expert' },
  { name: 'HTML5', icon: '🌐', color: '#e34f26', cat: 'frontend', level: 'Expert' },
  { name: 'CSS3', icon: '🎨', color: '#1572b6', cat: 'frontend', level: 'Expert' },
  { name: 'JavaScript', icon: '⚡', color: '#f7df1e', cat: 'frontend', level: 'Expert' },
  { name: 'TypeScript', icon: '🔷', color: '#3178c6', cat: 'frontend', level: 'Advanced' },
  { name: 'Next.js', icon: '▲', color: '#ffffff', cat: 'frontend', level: 'Intermediate' },
  // Backend
  { name: 'Node.js', icon: '🟢', color: '#68a063', cat: 'backend', level: 'Expert' },
  { name: 'Express.js', icon: '🚂', color: '#ffffff', cat: 'backend', level: 'Expert' },
  { name: 'REST APIs', icon: '🔗', color: '#ff6c37', cat: 'backend', level: 'Expert' },
  { name: 'Python', icon: '🐍', color: '#3776ab', cat: 'backend', level: 'Intermediate' },
  // Database
  { name: 'MongoDB', icon: '🍃', color: '#4ea94b', cat: 'database', level: 'Advanced' },
  { name: 'MySQL', icon: '🐬', color: '#00758f', cat: 'database', level: 'Advanced' },
  { name: 'PostgreSQL', icon: '🐘', color: '#336791', cat: 'database', level: 'Intermediate' },
  // Tools
  { name: 'Git & GitHub', icon: '🐙', color: '#f05032', cat: 'tools', level: 'Expert' },
  { name: 'Docker', icon: '🐳', color: '#2496ed', cat: 'tools', level: 'Intermediate' },
  { name: 'AWS', icon: '☁️', color: '#ff9900', cat: 'tools', level: 'Beginner' },
  { name: 'Linux / CLI', icon: '🐧', color: '#fcc624', cat: 'tools', level: 'Advanced' },
  { name: 'Vite', icon: '⚡', color: '#646cff', cat: 'tools', level: 'Advanced' },
]



export default function Skills() {
  const ref = useRef(null)
  const [active, setActive] = useState('all')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'all' ? techs : techs.filter(t => t.cat === active)


  return (
    <section id="skills" className="skills-v2" ref={ref}>
      <div className="container">
        <div className={`section-title reveal ${visible ? 'visible' : ''}`}>
          <div className="section-tag">02. Skills</div>
          <h2>My Tech Stack</h2>
          <p>Technologies I build with — click a category to filter</p>
        </div>

        {/* Category Tabs */}
        <div className={`skills-tabs reveal ${visible ? 'visible' : ''}`}>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`skills-tab ${active === cat.id ? 'active' : ''}`}
              onClick={() => setActive(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="tech-grid">
          {filtered.map((tech, i) => (
            <div
              key={tech.name}
              className={`tech-card reveal ${visible ? 'visible' : ''}`}
              style={{
                '--tech-color': tech.color,
                animationDelay: `${i * 50}ms`,
                transitionDelay: `${i * 40}ms`,
              }}
            >
              <div className="tech-card-glow" />
              <div className="tech-icon">{tech.icon}</div>
              <div className="tech-name">{tech.name}</div>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
