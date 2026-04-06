import { useState, useEffect, useRef } from 'react'

const roles = [
  'Full Stack Developer',
  'React Specialist',
  'UI/UX Enthusiast',
  'Open Source Builder',
]

function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animFrame
    const particles = []
    const count = 60

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124, 58, 237, ${p.alpha})`
        ctx.fill()
        p.x += p.dx
        p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })

      // Draw connecting lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.08 * (1 - dist / 110)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      animFrame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-particles" />
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <ParticleCanvas />

      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            Available for opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Rahul Ranjan</h1>
          <p className="hero-role">
            <span className="hero-role-static">I'm a </span>
            <span className="hero-role-typed">{displayed}<span className="cursor" /></span>
          </p>
          <p className="hero-desc">
            A passionate B.Tech CSE student building modern, scalable web experiences.
            I turn ideas into elegant digital products with clean code and great design.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              <span>🚀</span> View My Work
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              <span>💬</span> Let's Talk
            </button>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <h3>6+</h3>
              <p>Projects Built</p>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <h3>19+</h3>
              <p>Technologies</p>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <h3>∞</h3>
              <p>Curiosity</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-code-card">
            <div className="code-header">
              <div className="code-dots">
                <span /><span /><span />
              </div>
              <div className="code-title">portfolio.js</div>
              <div className="code-header-dot" />
            </div>
            <div className="code-body">
              {[
                { num: 1,  content: <><span className="code-keyword">const</span> <span className="code-var">developer</span> = {'{'}</> },
                { num: 2,  content: <>&nbsp;&nbsp;<span className="code-prop">name</span>: <span className="code-string">"Rahul Ranjan"</span>,</> },
                { num: 3,  content: <>&nbsp;&nbsp;<span className="code-prop">role</span>: <span className="code-string">"Full Stack Dev"</span>,</> },
                { num: 4,  content: <>&nbsp;&nbsp;<span className="code-prop">stack</span>: [<span className="code-string">"React"</span>, <span className="code-string">"Node"</span>],</> },
                { num: 5,  content: <>&nbsp;&nbsp;<span className="code-prop">loves</span>: <span className="code-string">"Clean Code"</span>,</> },
                { num: 6,  content: <>&nbsp;&nbsp;<span className="code-prop">available</span>: <span className="code-keyword">true</span>,</> },
                { num: 7,  content: <>{'}'};</> },
                { num: 8,  content: <span className="code-comment">{'// Building the future 🚀'}</span> },
                { num: 9,  content: <><span className="code-func">console</span>.<span className="code-func">log</span>(<span className="code-string">"Hello World!"</span>)</> },
              ].map(({ num, content }) => (
                <div key={num} className="code-line">
                  <span className="code-num">{num}</span>
                  <span>{content}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero-float hero-float-1">⚛️ React</div>
          <div className="hero-float hero-float-2">🟢 Node.js</div>
          <div className="hero-float hero-float-3">🍃 MongoDB</div>
        </div>
      </div>

      <div className="hero-scroll-hint" onClick={() => scrollTo('about')}>
        <div className="hero-scroll-mouse"><div /></div>
        <span>Scroll</span>
      </div>
    </section>
  )
}
