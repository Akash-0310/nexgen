import { useParams, Link, Navigate } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaArrowRight, FaArrowLeft, FaCheckCircle, FaRegClock } from 'react-icons/fa';
import { getResource, resources } from '../data/resources';

export default function ResourceDetail() {
  const { slug } = useParams();
  const resource = getResource(slug);

  if (!resource) return <Navigate to="/resources" replace />;

  // `tag` marks an Explore item; `category` marks a Popular/featured article.
  const label = resource.tag || resource.category || 'Resource';
  const related = resources.filter((r) => r.slug !== resource.slug).slice(0, 3);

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
              <Link to="/resources" className="detail-back"><FaArrowLeft /> All Resources</Link>
              <span className="section__badge">
                {resource.icon && <span className="detail-badge-icon">{resource.icon}</span>} {label}
              </span>
              <h1 className="page-hero__title">{resource.title}</h1>
              <p className="page-hero__subtitle" style={{ margin: '0 0 24px' }}>{resource.tagline}</p>
              {resource.readTime && (
                <p className="detail-meta"><FaRegClock /> {resource.readTime}</p>
              )}
              <div className="hero__actions">
                <Link to="/pricing" className="btn btn--primary btn--lg btn--glow">
                  Get Access <FaArrowRight />
                </Link>
                <Link to="/resources" className="btn btn--outline btn--lg">Browse Library</Link>
              </div>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <div className="page-hero__image-frame">
              <img src={resource.img} alt={resource.title} loading="eager" />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Overview + key points */}
      <section className="section">
        <div className="container">
          <div className="story__grid">
            <AnimateOnScroll variant="fade-right">
              <div className="story__content">
                <span className="section__badge">Overview</span>
                <h2 className="section__title" style={{ textAlign: 'left' }}>About This Resource</h2>
                {resource.overview.map((para, i) => (
                  <p key={i} className="story__text">{para}</p>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left" delay={150}>
              <div className="glass-card detail-list-card">
                <h3 className="detail-list-card__title">
                  {resource.category ? 'What you\'ll learn' : 'What\'s inside'}
                </h3>
                <ul className="check-list">
                  {resource.points.map((item) => (
                    <li key={item}><FaCheckCircle /> <span>{item}</span></li>
                  ))}
                </ul>
                <Link to="/pricing" className="btn btn--primary btn--full btn--glow" style={{ marginTop: '8px' }}>
                  Get Access <FaArrowRight />
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Related resources */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Keep Exploring</span>
              <h2 className="section__title">Related Resources</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid">
            {related.map((r, i) => (
              <AnimateOnScroll key={r.slug} delay={i * 100} variant="fade-up">
                <Link to={`/resources/${r.slug}`} className="glass-card service-card service-card--with-image service-card--animated resource-card detail-link-card">
                  <span className="resource-card__tag">{r.tag}</span>
                  <div className="service-card__image">
                    <img src={r.img} alt={r.title} loading="lazy" />
                    <div className="service-card__image-overlay"></div>
                  </div>
                  <div className="service-card__icon service-card__icon--animated">{r.icon}</div>
                  <h3 className="service-card__title">{r.title}</h3>
                  <p className="service-card__desc">{r.desc}</p>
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
              <img className="cta-card__bg-img" src={resource.img} alt="" loading="lazy" />
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Want more like this?</h2>
              <p>Join our newsletter and get our best resources delivered once a month.</p>
              <Link to="/contact" className="btn btn--primary btn--lg btn--glow">
                Subscribe <FaArrowRight />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
