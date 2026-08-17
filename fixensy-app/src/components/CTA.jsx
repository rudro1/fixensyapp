import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import './cta.css'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section cta">
      <div className="container">
        <div className="cta-panel reveal">
          <div className="cta-copy">
            <h2>Ready to transform your AI projects?</h2>
            <p>
              Get started with Fixensy today and experience the power of high-quality data
              annotation. Our team is ready to help you scale your AI initiatives.
            </p>
            <a href="mailto:info@fixensy.com" className="btn btn-primary">
              Start Your Project <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="cta-newsletter">
            <p className="cta-newsletter-title">Stay updated</p>
            <p className="cta-newsletter-sub">Get the latest insights on AI and data annotation.</p>
            {submitted ? (
              <div className="cta-success"><Check size={16} /> You're subscribed</div>
            ) : (
              <form onSubmit={handleSubmit} className="cta-form">
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
