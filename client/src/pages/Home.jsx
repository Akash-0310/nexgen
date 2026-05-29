import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaCode, FaMobileAlt, FaCloud, FaChartLine, FaShieldAlt, FaHeadset, FaArrowRight } from 'react-icons/fa';

const services = [
  { icon: <FaCode />, title: 'Web Development', desc: 'Custom websites and web applications built with modern technologies for optimal performance.', img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop' },
  { icon: <FaMobileAlt />, title: 'Mobile Apps', desc: 'Native and cross-platform mobile applications that deliver seamless user experiences.', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop' },
  { icon: <FaCloud />, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure and migration services for growing businesses.', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop' },
  { icon: <FaChartLine />, title: 'Digital Strategy', desc: 'Data-driven strategies to help your business grow and stay ahead of competition.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop' },
  { icon: <FaShieldAlt />, title: 'Cybersecurity', desc: 'Comprehensive security solutions to protect your digital assets and data.', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop' },
  { icon: <FaHeadset />, title: '24/7 Support', desc: 'Round-the-clock technical support to keep your operations running smoothly.', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop' },
];

const stats = [
  { number: '500+', label: 'Projects Delivered' },
  { number: '150+', label: 'Happy Clients' },
  { number: '50+', label: 'Team Members' },
  { number: '10+', label: 'Years Experience' },
];

const testimonials = [
  { name: 'Sarah Johnson', role: 'CEO, TechVault', text: 'NexGen transformed our digital presence completely. Their team delivered beyond our expectations with a solution that drove 40% more engagement.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face' },
  { name: 'Michael Chen', role: 'CTO, DataFlow', text: 'The cloud migration was seamless. NexGen\'s expertise saved us months of work and significantly reduced our infrastructure costs.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face' },
  { name: 'Emily Rodriguez', role: 'Founder, GreenLeaf', text: 'Working with NexGen was a game-changer. They understood our vision and built an app that our users absolutely love.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face' },
];

const logos = ['TechVault', 'DataFlow', 'GreenLeaf', 'CloudNine', 'PixelForge', 'NovaByte'];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1"></div>
          <div className="hero__gradient-orb hero__gradient-orb--2"></div>
          <div className="hero__gradient-orb hero__gradient-orb--3"></div>
          <ParticleField />
        </div>
        <div className="container hero__split">
          <div className="hero__text">
            <AnimateOnScroll variant="fade-right">
              <span className="hero__badge">Welcome to NexGen Solutions</span>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-right" delay={100}>
              <h1 className="hero__title">
                We Build <span className="text-gradient">Digital Solutions</span> That Drive Growth
              </h1>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-right" delay={200}>
              <p className="hero__subtitle">
                Transform your business with cutting-edge technology solutions. From web development
                to cloud infrastructure, we deliver excellence at every step.
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-right" delay={300}>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn--primary btn--lg btn--glow">
                  Start a Project <FaArrowRight />
                </Link>
                <Link to="/about" className="btn btn--outline btn--lg">
                  Learn More
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={400} className="hero__visual">
            <div className="hero__image-stack">
              <div className="hero__image-main">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Team collaborating on digital solutions"
                  loading="eager"
                />
              </div>
              <div className="hero__image-float hero__image-float--1">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=200&fit=crop"
                  alt="Developer coding"
                  loading="eager"
                />
              </div>
              <div className="hero__image-float hero__image-float--2">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop"
                  alt="Data analytics dashboard"
                  loading="eager"
                />
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Trusted by logos */}
        <div className="container">
          <AnimateOnScroll delay={600}>
            <div className="trusted-by">
              <span className="trusted-by__label">Trusted by innovative companies</span>
              <div className="trusted-by__logos">
                {logos.map((logo) => (
                  <div key={logo} className="trusted-by__logo">{logo}</div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">What We Do</span>
              <h2 className="section__title">Our Services</h2>
              <p className="section__subtitle">
                We offer a comprehensive suite of digital services to help your business thrive in
                the modern landscape.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--with-image service-card--animated">
                  <div className="service-card__image">
                    <img src={service.img} alt={service.title} loading="lazy" />
                    <div className="service-card__image-overlay"></div>
                  </div>
                  <div className="service-card__icon service-card__icon--animated">{service.icon}</div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.desc}</p>
                  <span className="service-card__arrow"><FaArrowRight /></span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with background image */}
      <section className="section section--accent section--stats section--with-bg">
        <div className="section__bg-image">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=600&fit=crop"
            alt=""
            loading="lazy"
          />
        </div>
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1" style={{ opacity: 0.08 }}></div>
        </div>
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Our Impact</span>
              <h2 className="section__title">Numbers Speak for Themselves</h2>
            </div>
          </AnimateOnScroll>
          <div className="stats__grid">
            {stats.map((stat, i) => (
              <AnimateOnScroll key={stat.label} delay={i * 150} variant="scale">
                <div className="stat-card glass-card">
                  <span className="stat-card__number">{stat.number}</span>
                  <span className="stat-card__label">{stat.label}</span>
                  <div className="stat-card__bar"></div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Testimonials</span>
              <h2 className="section__title">What Our Clients Say</h2>
              <p className="section__subtitle">
                Don't just take our word for it. Here's what our clients have to say about working with us.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="testimonials__grid">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={t.name} delay={i * 150} variant={['fade-right', 'fade-up', 'fade-left'][i]}>
                <div className="glass-card testimonial-card testimonial-card--animated">
                  <div className="testimonial-card__quote">"</div>
                  <p className="testimonial-card__text">{t.text}</p>
                  <div className="testimonial-card__author">
                    <img className="testimonial-card__avatar-img" src={t.img} alt={t.name} loading="lazy" />
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                  <div className="testimonial-card__stars">
                    {'★★★★★'}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section cta-section--with-image">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated cta-card--with-image">
              <img
                className="cta-card__bg-img"
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=500&fit=crop"
                alt=""
                loading="lazy"
              />
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Ready to Transform Your Business?</h2>
              <p>Let's discuss how we can help you achieve your digital goals.</p>
              <Link to="/contact" className="btn btn--primary btn--lg btn--glow">
                Get in Touch <FaArrowRight />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
