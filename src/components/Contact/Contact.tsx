import { useScrollReveal } from '@/hooks/useScrollReveal';
import { personal } from '@/data/personal';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import './Contact.css';

const LINKS = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { label: 'GitHub', value: personal.github, href: `https://${personal.github}` },
  { label: 'LinkedIn', value: personal.linkedin, href: `https://${personal.linkedin}` },
  { label: 'Instagram', value: personal.instagram, href: `https://instagram.com/${personal.instagram.replace('@', '')}` },
  { label: 'Discord', value: personal.discord, href: '#' },
];

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <SectionHeader number="05" heading="Contact" accentWord="Contact" />

        <div className="contact__grid">
          <div className="contact__headline reveal">
            <h2 className="contact__title">
              Let's work{' '}
              <em>together.</em>
            </h2>
          </div>

          <div className="contact__links reveal">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="contact__link"
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                data-cursor="hover"
              >
                <span className="contact__link-label">{link.label}</span>
                <span className="contact__link-value">{link.value}</span>
              </a>
            ))}

            <a
              href="/cv.pdf"
              download
              className="contact__cv"
              data-cursor="hover"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
