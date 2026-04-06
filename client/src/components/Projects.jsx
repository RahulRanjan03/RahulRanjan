import { useEffect, useRef } from 'react'

const projects = [
  {
    emoji: '📄',
    thumbClass: '',
    title: 'Resume Builder',
    desc: 'A web-based resume builder that lets users create, customize, and export professional resumes with ease.',
    tags: ['PHP'],
    github: 'https://github.com/RahulRanjan03/Resume-builder',
    live: '#',
  },
  {
    emoji: '🗺️',
    thumbClass: 'project-thumb-2',
    title: 'AI Hidden Gem Explorer',
    desc: 'An AI-powered app that discovers hidden gem locations and off-the-beaten-path destinations for travelers.',
    tags: ['JavaScript'],
    github: 'https://github.com/RahulRanjan03/Ai-Hidden-Gem-Explorer',
    live: '#',
  },
  {
    emoji: '🖥️',
    thumbClass: 'project-thumb-3',
    title: 'Ultimate Page Replacement Simulator',
    desc: 'An interactive simulator for visualizing and comparing OS page replacement algorithms like FIFO, LRU, and Optimal.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/RahulRanjan03/Ultimate-Page-Replacement-Simulator',
    live: '#',
  },
  {
    emoji: '🎓',
    thumbClass: 'project-thumb-4',
    title: 'Swastik Classes',
    desc: 'An LMS website built with the MERN stack for managing courses, students, and online learning content.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/RahulRanjan03/swastik-classes',
    live: '#',
  },
  {
    emoji: '🎬',
    thumbClass: 'project-thumb-5',
    title: 'CineBook',
    desc: 'A movie booking and discovery platform with seat selection, showtimes, and personalized recommendations.',
    tags: ['TypeScript', 'React'],
    github: 'https://github.com/RahulRanjan03/CineBook',
    live: '#',
  },
  {
    emoji: '🏥',
    thumbClass: 'project-thumb-alt',
    title: 'MediTrack',
    desc: 'A healthcare tracking application for managing patient records, appointments, and medical history.',
    tags: ['JavaScript', 'Node.js', 'MongoDB'],
    github: 'https://github.com/RahulRanjan03/MediTrack',
    live: '#',
  },
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')),
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <div className="section-title reveal">
          <div className="section-tag">03. Projects</div>
          <h2>What I've Built</h2>
          <p>A selection of real projects I've built — from AI apps to full-stack platforms</p>
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="glass-card project-card reveal">
              <div className={`project-thumb ${p.thumbClass}`}>
                <span>{p.emoji}</span>
                <div className="project-overlay">
                  <a href={p.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    ⭐ GitHub
                  </a>
                  {p.live !== '#' && (
                    <a href={p.live} className="project-link" target="_blank" rel="noopener noreferrer">
                      🚀 Live
                    </a>
                  )}
                </div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
