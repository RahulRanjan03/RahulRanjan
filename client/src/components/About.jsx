import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add('visible'),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <div className="section-title reveal">
          <div className="section-tag">01. About Me</div>
          <h2>Who I Am</h2>
        </div>

        <div className="about-grid">
          <div className="about-image-wrap reveal">
            <div className="about-avatar">
              👨‍💻
              <div className="about-badge-float">
                <span>🏆</span>
                <div className="about-badge-float-text">
                  <strong>B.Tech</strong>
                  <small>Student</small>
                </div>
              </div>
            </div>
          </div>

          <div className="about-content reveal">
            <h2>
              Passionate Developer &<br />
              <span>Problem Solver</span>
            </h2>
            <p>
              I'm a passionate full-stack developer currently pursuing my B.Tech. My journey
              began with curiosity about how technology works, which gradually turned into a
              strong interest in building meaningful digital solutions.
            </p>
            <p>
              I enjoy solving problems and continuously improving my knowledge. I focus on
              growth, creativity, and delivering impactful work.
            </p>
            <p>
              I'm always striving to learn, adapt, and challenge myself to become a better
              developer and create value through technology.
            </p>

            <div className="about-tags">
              {['Problem Solver', 'Team Player', 'Fast Learner', 'Detail-Oriented', 'Creative Thinker'].map(tag => (
                <span key={tag} className="about-tag">{tag}</span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1cFrMgO1uatlvvlSn5wIaXImXSL1Edi-l/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              📄 Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
