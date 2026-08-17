import { Quote } from 'lucide-react'
import './testimonial.css'

export default function Testimonial() {
  return (
    <section className="section testimonial">
      <div className="container">
        <div className="testimonial-card reveal">
          <Quote className="testimonial-mark" size={40} strokeWidth={1.5} />
          <p className="testimonial-quote">
            Fixensy transformed our data annotation process. The quality and speed are unmatched —
            we reduced annotation time by 70% while improving accuracy.
          </p>
          <div className="testimonial-author">
            <span className="testimonial-avatar">S</span>
            <div>
              <strong>Sarah Johnson</strong>
              <span>Head of AI, TechVision Inc.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
