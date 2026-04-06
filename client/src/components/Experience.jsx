import { useEffect, useRef } from 'react'

const timeline = [
  {
    emoji: '💼',
    date: 'Present',
    title: 'Web Developer',
    company: 'VanillaKart',
    desc: 'Working as a web developer at VanillaKart, building and maintaining web applications, designing user interfaces, and delivering impactful digital solutions for the company.',
  },
  {
    emoji: '🎓',
    date: '2023 – Present',
    title: 'B.Tech – Computer Science & Engineering',
    company: 'Lovely Professional University',
    desc: 'Pursuing B.Tech in CSE at LPU. Focused on full-stack web development, data structures, algorithms, and software engineering principles. Building real-world projects alongside academics.',
  },
  {
    emoji: '🏫',
    date: 'Until 2023',
    title: 'Higher Secondary Education (12th)',
    company: 'Hill Top School',
    desc: 'Completed higher secondary education at Hill Top School. Developed a strong foundation in science and mathematics, which sparked a deep interest in computer science and technology.',
  },
]


export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')),
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <div className="section-title reveal">
          <div className="section-tag">04. Experience</div>
          <h2>My Journey</h2>
          <p>Where I've worked, studied, and grown as a developer</p>
        </div>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item reveal">
              <div className="timeline-dot">{item.emoji}</div>
              <div className="glass-card timeline-content">
                <div className="timeline-date">{item.date}</div>
                <h3>{item.title}</h3>
                <div className="timeline-company">{item.company}</div>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
