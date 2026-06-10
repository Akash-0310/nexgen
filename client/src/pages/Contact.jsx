import { useState } from 'react';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaBriefcase, FaUserTie, FaNewspaper, FaLifeRing, FaComments, FaFileSignature, FaRocket } from 'react-icons/fa';

const contactInfo = [
  { icon: <FaMapMarkerAlt />, title: 'Office', lines: ['123 Innovation Drive', 'San Francisco, CA 94105'] },
  { icon: <FaPhone />, title: 'Phone', lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'] },
  { icon: <FaEnvelope />, title: 'Email', lines: ['hello@nexggen.com', 'support@nexggen.com'] },
  { icon: <FaClock />, title: 'Hours', lines: ['Mon - Fri: 9AM - 6PM', 'Sat - Sun: Closed'] },
];

const offices = [
  { city: 'San Francisco', role: 'Global Headquarters', lines: ['123 Innovation Drive', 'San Francisco, CA 94105'] },
  { city: 'London', role: 'EMEA Office', lines: ['48 Shoreditch High St', 'London, E1 6JQ, UK'] },
  { city: 'Singapore', role: 'APAC Office', lines: ['12 Marina Boulevard', 'Singapore 018982'] },
];

const departments = [
  { icon: <FaBriefcase />, title: 'New Business', desc: 'Have a project to discuss? Our solutions team will scope it with you.', email: 'sales@nexggen.com' },
  { icon: <FaLifeRing />, title: 'Support', desc: 'Already a client and need a hand? Our support desk is here 24/7.', email: 'support@nexggen.com' },
  { icon: <FaUserTie />, title: 'Careers', desc: 'Want to join the team? Send us your portfolio and say hello.', email: 'careers@nexggen.com' },
  { icon: <FaNewspaper />, title: 'Press & Media', desc: 'For interviews, speaking, and media kits, reach our comms team.', email: 'press@nexggen.com' },
];

const steps = [
  { icon: <FaComments />, title: '1. We Listen', desc: 'Within one business day we reach out to learn about your goals, timeline, and budget.' },
  { icon: <FaFileSignature />, title: '2. We Propose', desc: 'You receive a clear, no-obligation proposal outlining scope, approach, and pricing.' },
  { icon: <FaRocket />, title: '3. We Build', desc: 'Once we\'re aligned, your dedicated team kicks off and keeps you in the loop every step.' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully! We\'ll get back to you soon.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-hero page-hero--with-illustration">
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1"></div>
          <div className="hero__gradient-orb hero__gradient-orb--2"></div>
          <ParticleField />
        </div>
        <div className="container page-hero__split">
          <div className="page-hero__text">
            <AnimateOnScroll variant="fade-right">
              <span className="section__badge">Contact Us</span>
              <h1 className="page-hero__title">Let's Start a Conversation</h1>
              <p className="page-hero__subtitle" style={{ margin: 0 }}>
                Have a project in mind? We'd love to hear about it. Get in touch and let's create
                something amazing together.
              </p>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <div className="page-hero__image-frame">
              <img
                src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&h=450&fit=crop"
                alt="Get in touch with us"
                loading="eager"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact__grid">
            {/* Contact Info */}
            <div className="contact__info">
              {/* Office image */}
              <AnimateOnScroll variant="fade-right">
                <div className="contact__office-image glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=280&fit=crop"
                    alt="Nexggen office"
                    loading="lazy"
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '20px 20px 0 0' }}
                  />
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ marginBottom: '4px' }}>Visit Our Office</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      Come say hello at our San Francisco headquarters.
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>

              {contactInfo.map((item, i) => (
                <AnimateOnScroll key={item.title} delay={(i + 1) * 120} variant="fade-right">
                  <div className="glass-card contact-info-card contact-info-card--animated">
                    <div className="contact-info-card__icon">{item.icon}</div>
                    <div>
                      <h3>{item.title}</h3>
                      {item.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            {/* Contact Form */}
            <AnimateOnScroll delay={200} variant="fade-left">
              <form className="glass-card contact-form contact-form--animated" onSubmit={handleSubmit}>
                <h2 className="contact-form__title">Send us a Message</h2>

                {status.message && (
                  <div className={`contact-form__status contact-form__status--${status.type}`}>
                    {status.message}
                  </div>
                )}

                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text" id="name" name="name" value={form.name}
                      onChange={handleChange} required placeholder="John Doe"
                    />
                  </div>
                  <div className="contact-form__group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email" id="email" name="email" value={form.email}
                      onChange={handleChange} required placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="contact-form__group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text" id="subject" name="subject" value={form.subject}
                    onChange={handleChange} required placeholder="Project inquiry"
                  />
                </div>

                <div className="contact-form__group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message" rows="5" value={form.message}
                    onChange={handleChange} required placeholder="Tell us about your project..."
                  />
                </div>

                <button type="submit" className="btn btn--primary btn--lg btn--full btn--glow" disabled={loading}>
                  {loading ? (
                    <span className="btn__spinner"></span>
                  ) : (
                    <>Send Message <FaPaperPlane /></>
                  )}
                </button>
              </form>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Reach the Right Team</span>
              <h2 className="section__title">Talk to a Department</h2>
              <p className="section__subtitle">
                Skip the runaround — get straight to the people who can help you fastest.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {departments.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                  <a href={`mailto:${item.email}`} className="featured-card__link">{item.email}</a>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">What Happens Next</span>
              <h2 className="section__title">From Hello to Kickoff</h2>
              <p className="section__subtitle">
                No mystery, no pressure. Here's exactly what to expect after you hit send.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {steps.map((step, i) => (
              <AnimateOnScroll key={step.title} delay={i * 130} variant="fade-up">
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{step.icon}</div>
                  <h3 className="service-card__title">{step.title}</h3>
                  <p className="service-card__desc">{step.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Global offices */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Worldwide</span>
              <h2 className="section__title">Our Global Offices</h2>
              <p className="section__subtitle">
                Three hubs across three continents mean there's always someone awake to help.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {offices.map((office, i) => (
              <AnimateOnScroll key={office.city} delay={i * 120} variant="scale">
                <div className="glass-card contact-info-card contact-info-card--animated">
                  <div className="contact-info-card__icon"><FaMapMarkerAlt /></div>
                  <div>
                    <h3>{office.city}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '8px' }}>{office.role}</p>
                    {office.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Map / Office section */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Our Location</span>
              <h2 className="section__title">Find Us Here</h2>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll variant="scale" delay={150}>
            <div className="contact__map-frame glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=400&fit=crop"
                alt="San Francisco cityscape"
                loading="lazy"
                style={{ width: '100%', height: '350px', objectFit: 'cover' }}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
