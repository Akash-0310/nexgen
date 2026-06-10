import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { resources, featured } from '../data/resources';
import { topics } from '../data/topics';

export default function Resources() {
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
              <span className="section__badge">Resources</span>
              <h1 className="page-hero__title">Knowledge Hub</h1>
              <p className="page-hero__subtitle" style={{ margin: 0 }}>
                Explore our collection of guides, tutorials, and insights to help you make informed
                decisions about your digital journey.
              </p>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <div className="page-hero__image-frame">
              <img
                src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600&h=450&fit=crop"
                alt="Library of resources"
                loading="eager"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Resource Cards with images */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <h2 className="section__title">Explore Resources</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid">
            {resources.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <Link to={`/resources/${item.slug}`} className="glass-card service-card service-card--with-image service-card--animated resource-card detail-link-card">
                  <span className="resource-card__tag">{item.tag}</span>
                  <div className="service-card__image">
                    <img src={item.img} alt={item.title} loading="lazy" />
                    <div className="service-card__image-overlay"></div>
                  </div>
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                  <span className="service-card__arrow"><FaArrowRight /></span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resources with images */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Featured</span>
              <h2 className="section__title">Popular Resources</h2>
            </div>
          </AnimateOnScroll>
          <div className="featured__grid">
            {featured.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={(i % 3) * 150} variant={['fade-right', 'fade-up', 'fade-left'][i % 3]}>
                <Link to={`/resources/${item.slug}`} className="glass-card featured-card featured-card--animated detail-link-card">
                  <div className="featured-card__image">
                    <img src={item.img} alt={item.title} loading="lazy" />
                  </div>
                  <div className="featured-card__meta">
                    <span className="featured-card__category">{item.category}</span>
                    <span className="featured-card__time">{item.readTime}</span>
                  </div>
                  <h3 className="featured-card__title">{item.title}</h3>
                  <p className="featured-card__desc">{item.desc}</p>
                  <span className="featured-card__link">Read More <FaArrowRight /></span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Topic */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Browse by Topic</span>
              <h2 className="section__title">Explore What Interests You</h2>
              <p className="section__subtitle">
                Hundreds of articles, guides, and tools — organized by the topics our community
                cares about most.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {topics.map((topic, i) => (
              <AnimateOnScroll key={topic.title} delay={i * 90} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <Link to={`/topics/${topic.slug}`} className="glass-card service-card service-card--animated detail-link-card">
                  <div className="service-card__icon service-card__icon--animated">{topic.icon}</div>
                  <h3 className="service-card__title">{topic.title}</h3>
                  <p className="service-card__desc">{topic.count}</p>
                  <span className="service-card__arrow"><FaArrowRight /></span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter with background */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated cta-card--with-image">
              <img
                className="cta-card__bg-img"
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=500&fit=crop"
                alt=""
                loading="lazy"
              />
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Stay Updated</h2>
              <p>Get unlimited access to our insights, tools, and resources — starting with a free 14-day trial.</p>
              <Link to="/pricing" className="btn btn--primary btn--lg btn--glow">Subscribe Now <FaArrowRight /></Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
