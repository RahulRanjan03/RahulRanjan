import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'

// ── EmailJS config ──────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create a service (Gmail etc.) → copy Service ID
// 3. Create an email template     → copy Template ID
// 4. Go to Account → API Keys    → copy Public Key
// Then replace the three placeholders below:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'
// ───────────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const ref     = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')),
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus(null), 5000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <div className="section-title reveal">
          <div className="section-tag">05. Contact</div>
          <h2>Let's Work Together</h2>
          <p>Have a project in mind or just want to say hi? I'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Get In Touch</h3>
            <p>
              I'm currently open to full-time roles and exciting freelance projects.
              Whether you have a question, a proposal, or just want to connect — my
              inbox is always open!
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon">📧</div>
                <span>rahul11d42.hts21@gmail.com</span>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📱</div>
                <span>+91 7909087007</span>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <span>Jalandhar, Punjab, India</span>
              </div>
            </div>

            <div className="socials">
              <a href="https://github.com/RahulRanjan03" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">⭐</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">💼</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" title="Twitter">🐦</a>
              <a href="mailto:rahul11d42.hts21@gmail.com" className="social-link" title="Email">📧</a>
            </div>
          </div>

          <form className="contact-form reveal" ref={formRef} onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Project Collaboration"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project or idea..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {status === 'success' && (
              <div className="form-message success">
                ✅ Message sent successfully! I'll get back to you within 24 hours.
              </div>
            )}
            {status === 'error' && (
              <div className="form-message error">
                ❌ Something went wrong. Please try again or email me directly.
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary form-submit"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                <><div className="spinner" /> Sending...</>
              ) : (
                <>🚀 Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
