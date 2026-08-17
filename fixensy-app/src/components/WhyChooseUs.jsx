import { Target, Zap, Lock, Users, Layers, BadgeCheck } from 'lucide-react'
import './whyChooseUs.css'

const REASONS = [
  { icon: Target, title: 'Precision Accuracy', desc: 'Our expert annotators deliver 99.9% accuracy rates, ensuring your models train on the highest quality data.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Scale smarter with our trained annotation network and deliver results 5x faster than traditional workflows.' },
  { icon: Lock, title: 'Enterprise Security', desc: 'Bank-grade encryption and SOC 2 compliance keep your data secure and confidential.' },
  { icon: Users, title: 'Expert Team', desc: 'Vertically specialized annotators across 50+ countries with domain expertise in your industry.' },
  { icon: Layers, title: 'Scalable Solutions', desc: 'From pilot projects to enterprise deployments, our infrastructure scales with your needs.' },
  { icon: BadgeCheck, title: 'Quality Assurance', desc: 'A multi-layer QA process with automated checks and human review guarantees exceptional results.' },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="section why">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Why choose Fixensy</span>
          <h2>Human expertise, AI-grade precision</h2>
          <p>Industry-leading data annotation services built for teams that can't afford to get it wrong.</p>
        </div>

        <div className="why-grid">
          {REASONS.map(({ icon: Icon, title, desc }, i) => (
            <div className={`why-item reveal reveal-delay-${(i % 3) + 1}`} key={title}>
              <Icon size={22} strokeWidth={1.6} className="why-icon" />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
