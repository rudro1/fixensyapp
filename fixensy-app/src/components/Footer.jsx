import { Mail, Phone, MapPin, Linkedin, Facebook, Youtube } from 'lucide-react'
import './footer.css'

const COLUMNS = [
  {
    title: 'Services',
    links: ['Data Collection', 'Data Annotation', 'Data Evaluation', 'Data Transcription'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Join Our Crowd', 'Careers', 'Contact Us'],
  },
  {
    title: 'Resources',
    links: ['Case Studies'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service'],
  },
]

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#top" className="nav-logo">
            <span className="nav-logo-mark">F</span>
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
                  <li key={l}><a href="#top">{l}</a></li>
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
