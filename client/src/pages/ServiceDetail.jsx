import { useParams, Link, Navigate } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { getService, services } from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/" replace />;

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="page-hero page-hero--with-illustration">
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1"></div>
          <div className="hero__gradient-orb hero__gradient-orb--2"></div>
          <ParticleField />
        </div>
        <div className="container page-hero__split">
          <div className="page-hero__text">
            <AnimateOnScroll variant="fade-right">
              <Link to="/" className="detail-back"><FaArrowLeft /> All Services</Link>
              <span className="section__badge">
                <span className="detail-badge-icon">{service.icon}</span> Service
              </span>
              <h1 className="page-hero__title">{service.title}</h1>
              <p className="page-hero__subtitle" style={{ margin: '0 0 28px' }}>{service.tagline}</p>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn--primary btn--lg btn--glow">
                  Start a Project <FaArrowRight />
                </Link>
                <Link to="/contact" className="btn btn--outline btn--lg">Get a Quote</Link>
              </div>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <div className="page-hero__image-frame">
              <img src={service.img} alt={service.title} loading="eager" />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Overview + deliverables */}
      <section className="section">
        <div className="container">
          <div className="story__grid">
            <AnimateOnScroll variant="fade-right">
              <div className="story__content">
                <span className="section__badge">Overview</span>
                <h2 className="section__title" style={{ textAlign: 'left' }}>What We Deliver</h2>
                {service.overview.map((para, i) => (
                  <p key={i} className="story__text">{para}</p>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left" delay={150}>
              <div className="glass-card detail-list-card">
                <h3 className="detail-list-card__title">Included in every engagement</h3>
                <ul className="check-list">
                  {service.deliverables.map((item) => (
                    <li key={item}><FaCheckCircle /> <span>{item}</span></li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn--primary btn--full btn--glow" style={{ marginTop: '8px' }}>
                  Discuss Your Project <FaArrowRight />
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Capabilities / features */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Capabilities</span>
              <h2 className="section__title">What Sets This Apart</h2>
              <p className="section__subtitle">
                The details that turn a working product into one your customers and your team genuinely love.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {service.features.map((f, i) => (
              <AnimateOnScroll key={f.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{f.icon}</div>
                  <h3 className="service-card__title">{f.title}</h3>
                  <p className="service-card__desc">{f.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section section--stats">
        <div className="container">
          <div className="stats__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {service.stats.map((stat, i) => (
              <AnimateOnScroll key={stat.label} delay={i * 120} variant="scale">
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

      {/* Related services */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Explore More</span>
              <h2 className="section__title">Related Services</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid">
            {related.map((s, i) => (
              <AnimateOnScroll key={s.slug} delay={i * 100} variant="fade-up">
                <Link to={`/services/${s.slug}`} className="glass-card service-card service-card--with-image service-card--animated detail-link-card">
                  <div className="service-card__image">
                    <img src={s.img} alt={s.title} loading="lazy" />
                    <div className="service-card__image-overlay"></div>
                  </div>
                  <div className="service-card__icon service-card__icon--animated">{s.icon}</div>
                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>
                  <span className="service-card__arrow"><FaArrowRight /></span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section cta-section--with-image">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated cta-card--with-image">
              <img className="cta-card__bg-img" src={service.img} alt="" loading="lazy" />
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Ready to get started with {service.title}?</h2>
              <p>Tell us about your goals and we'll put together a plan tailored to you.</p>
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
