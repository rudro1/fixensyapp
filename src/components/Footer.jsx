import { Mail, Phone, MapPin, Linkedin, Facebook, Youtube } from 'lucide-react'
import LogoMark from './LogoMark.jsx'
import './footer.css'

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Data Collection', href: '#services' },
      { label: 'Data Annotation', href: '#services' },
      { label: 'Data Evaluation', href: '#services' },
      { label: 'Data Transcription', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: 'https://fixensy.com/about', external: true },
      { label: 'Join Our Crowd', href: 'https://fixensy.com/join-our-crowd', external: true },
      { label: 'Careers', href: 'https://fixensy.com/career', external: true },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Case Studies', href: 'https://fixensy.com/case-studies', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#top" className="nav-logo">
            <span className="nav-logo-mark"><LogoMark size={17} color="#FFFFFF" /></span>
            Fixensy
          </a>
          <p>Empowering AI with high-quality human intelligence.</p>

          <ul className="footer-contact">
            <li><Mail size={15} /> info@fixensy.com</li>
            <li><Phone size={15} /> +44 7380 896741</li>
            <li><MapPin size={15} /> UK Office: 58 Peregrine Road, Hainault Ilford Essex, IG6 3SZ, United Kingdom</li>
            <li><MapPin size={15} /> Bangladesh Office: Level-7B, Silicon Tower, Rajshahi Hi-Tech Park, Rajshahi-6201, Bangladesh</li>
          </ul>

          <div className="footer-social">
            <a href="https://www.linkedin.com/company/fixensy/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
            <a href="https://www.facebook.com/fixensy" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a>
            <a href="https://www.youtube.com/@Fixensy" aria-label="YouTube" target="_blank" rel="noreferrer"><Youtube size={17} /></a>
          </div>
        </div>

        <div className="footer-cols">
          {COLUMNS.map((col) => (
            <div key={col.title} className="footer-col">
              <p>{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Fixensy. All rights reserved.</span>
      </div>
    </footer>
  )
}
