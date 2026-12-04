import { socialLinks } from '@/lib/social-links';
import './ContactMe.css';

export default function ContactMe() {

  return (
    <section className="contact-me-section" id="contact">
      <div className="contact-me-card">
        <h2 className="contact-me-title">Let’s Connect</h2>
        <p className="contact-me-description">
          Feel free to reach out through any of these platforms
        </p>
        <div className="contact-links">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              rel="noopener noreferrer"
              className="contact-link-btn"
            >
              <span className="contact-link-icon">{link.icon}</span>
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
