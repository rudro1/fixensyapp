import { Search, ShieldCheck, Database, ScanEye, MessageSquareText, AudioLines, ArrowRight } from 'lucide-react'
import './services.css'

const SERVICES = [
  {
    icon: Search,
    title: 'Search Relevance',
    desc: 'Unbiased relevance data tailored to your project, collected across countries and languages.',
  },
  {
    icon: ShieldCheck,
    title: 'Content Moderation',
    desc: 'Harmful content detection, policy compliance review, multilingual moderation and real-time screening.',
  },
  {
    icon: Database,
    title: 'Data Collection',
    desc: 'Rich, requirement-specific datasets that train your models to respond to real-world scenarios.',
  },
  {
    icon: ScanEye,
    title: 'Computer Vision Annotation',
    desc: 'Image classification & tagging, object detection & bounding boxes, video annotation & tracking.',
  },
  {
    icon: MessageSquareText,
    title: 'Natural Language Processing',
    desc: 'Text classification, sentiment analysis and intent detection for high-performance NLP.',
  },
  {
    icon: AudioLines,
    title: 'Speech & Audio Annotation',
    desc: 'Multilingual transcription, speaker identification, emotion recognition and way-of-speech tagging.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Our services</span>
          <h2>Smarter AI starts with better data</h2>
          <p>Six specialized annotation disciplines, one accountable team — built to fit the shape of your model.</p>
        </div>

        <div className="services-grid">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <a
              href="#contact"
              className={`service-card reveal reveal-delay-${(i % 3) + 1}`}
              key={title}
            >
              <div className="service-icon"><Icon size={20} strokeWidth={1.8} /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="service-link">Learn more <ArrowRight size={14} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
