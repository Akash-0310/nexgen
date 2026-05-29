import { useState } from 'react';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';

const contactInfo = [
  { icon: <FaMapMarkerAlt />, title: 'Office', lines: ['123 Innovation Drive', 'San Francisco, CA 94105'] },
  { icon: <FaPhone />, title: 'Phone', lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'] },
  { icon: <FaEnvelope />, title: 'Email', lines: ['hello@nexgen.com', 'support@nexgen.com'] },
  { icon: <FaClock />, title: 'Hours', lines: ['Mon - Fri: 9AM - 6PM', 'Sat - Sun: Closed'] },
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
                    alt="NexGen office"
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

      {/* Map / Office section */}
      <section className="section section--accent">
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
