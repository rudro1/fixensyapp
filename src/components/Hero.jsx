import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import './hero.css'

const BOXES = [
  { top: '14%', left: '10%', w: '30%', h: '34%', label: 'street_sign', conf: '0.98' },
  { top: '52%', left: '8%', w: '20%', h: '30%', label: 'pedestrian', conf: '0.96' },
  { top: '20%', left: '54%', w: '34%', h: '48%', label: 'vehicle', conf: '0.99' },
  { top: '70%', left: '58%', w: '22%', h: '20%', label: 'traffic_light', conf: '0.94' },
]

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy reveal is-visible">
          <span className="eyebrow">5x more trustworthy annotation</span>
          <h1 className="hero-title">
            Transforming AI with
            <br />
            <span className="hero-title-accent">high-quality</span> human intelligence
          </h1>
          <p className="hero-sub">
            Fixensy delivers trustworthy data annotation that helps AI models learn, adapt,
            and perform with real-world accuracy — powered by 1M+ annotators across 50+ countries.
          </p>

          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">
              Request a Quote <ArrowUpRight size={16} />
            </a>
            <a href="#services" className="btn btn-outline">See our services</a>
          </div>

          <ul className="hero-points">
            <li><CheckCircle2 size={16} /> Free consultation</li>
            <li><CheckCircle2 size={16} /> No long-term contracts</li>
            <li><CheckCircle2 size={16} /> 24/7 dedicated support</li>
          </ul>
        </div>

        <div className="hero-visual reveal reveal-delay-2 is-visible">
          <div className="hero-frame">
            <div className="hero-frame-bg" />
            {BOXES.map((b, i) => (
              <div
                key={b.label}
                className="hero-box"
                style={{ top: b.top, left: b.left, width: b.w, height: b.h, animationDelay: `${0.4 + i * 0.15}s` }}
              >
                <span className="hero-box-tag">{b.label} <em>{b.conf}</em></span>
              </div>
            ))}
            <div className="hero-frame-footer">
              <span className="tag-chip">frame_0842.jpg</span>
              <span className="hero-frame-status">
                <span className="hero-dot" /> Annotating live
              </span>
            </div>
          </div>

          <div className="hero-float-card">
            <strong>99.9%</strong>
            <span>Annotator accuracy rate</span>
          </div>
        </div>
      </div>
    </section>
  )
}
