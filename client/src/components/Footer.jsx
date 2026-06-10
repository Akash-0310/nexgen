import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const footerLinks = {
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQ', path: '/faq' },
  ],
  Services: [
    { name: 'Web Development', path: '/resources' },
    { name: 'Mobile Apps', path: '/resources' },
    { name: 'Cloud Solutions', path: '/resources' },
    { name: 'Consulting', path: '/resources' },
  ],
  Support: [
    { name: 'Help Center', path: '/faq' },
    { name: 'Documentation', path: '/resources' },
    { name: 'Community', path: '/resources' },
    { name: 'Contact Support', path: '/contact' },
  ],
};

const socialLinks = [
  { icon: <FaFacebookF />, url: '#', label: 'Facebook' },
  { icon: <FaTwitter />, url: '#', label: 'Twitter' },
  { icon: <FaLinkedinIn />, url: '#', label: 'LinkedIn' },
  { icon: <FaGithub />, url: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="navbar__logo">
              <div className="navbar__logo-icon">N</div>
              <span>Nexggen</span>
            </Link>
            <p className="footer__description">
              Empowering businesses with cutting-edge digital solutions. We transform ideas into
              exceptional digital experiences.
            </p>
            <div className="footer__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="footer__social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer__column">
              <h4 className="footer__heading">{category}</h4>
              <ul className="footer__list">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="footer__link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Nexggen Solutions. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
