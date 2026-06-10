import { useParams, Link, Navigate } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaArrowRight, FaArrowLeft, FaCheckCircle, FaRegFileAlt, FaRegClock } from 'react-icons/fa';
import { getTopic, topics } from '../data/topics';

export default function TopicDetail() {
  const { slug } = useParams();
  const topic = getTopic(slug);

  if (!topic) return <Navigate to="/resources" replace />;

  const related = topics.filter((t) => t.slug !== topic.slug).slice(0, 3);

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
              <Link to="/resources" className="detail-back"><FaArrowLeft /> All Topics</Link>
              <span className="section__badge">
                <span className="detail-badge-icon">{topic.icon}</span> Topic
              </span>
              <h1 className="page-hero__title">{topic.title}</h1>
              <p className="page-hero__subtitle" style={{ margin: '0 0 20px' }}>{topic.tagline}</p>
              <p className="detail-meta"><FaRegFileAlt /> {topic.count}</p>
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
              <img src={topic.img} alt={topic.title} loading="eager" />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Overview + what you'll find */}
      <section className="section">
        <div className="container">
          <div className="story__grid">
            <AnimateOnScroll variant="fade-right">
              <div className="story__content">
                <span className="section__badge">Overview</span>
                <h2 className="section__title" style={{ textAlign: 'left' }}>About This Topic</h2>
                {topic.overview.map((para, i) => (
                  <p key={i} className="story__text">{para}</p>
                ))}
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left" delay={150}>
              <div className="glass-card detail-list-card">
                <h3 className="detail-list-card__title">What you'll find here</h3>
                <ul className="check-list">
                  {topic.points.map((item) => (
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

      {/* Subtopics */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Explore</span>
              <h2 className="section__title">Subtopics</h2>
              <p className="section__subtitle">
                The areas within {topic.title.toLowerCase()} our community digs into most.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {topic.subtopics.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{s.icon}</div>
                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Popular articles in this topic */}
      <section className="section">
        <div className="container container--narrow">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Reading List</span>
              <h2 className="section__title">Popular in {topic.title}</h2>
            </div>
          </AnimateOnScroll>
          <div className="article-list">
            {topic.articles.map((a, i) => (
              <AnimateOnScroll key={a.title} delay={i * 80} variant="fade-up">
                <Link to="/pricing" className="glass-card article-item">
                  <span className="article-item__icon"><FaRegFileAlt /></span>
                  <div className="article-item__body">
                    <h3 className="article-item__title">{a.title}</h3>
                    <span className="article-item__time"><FaRegClock /> {a.readTime}</span>
                  </div>
                  <span className="article-item__arrow"><FaArrowRight /></span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Related topics */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Keep Exploring</span>
              <h2 className="section__title">Related Topics</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {related.map((t, i) => (
              <AnimateOnScroll key={t.slug} delay={i * 100} variant="fade-up">
                <Link to={`/topics/${t.slug}`} className="glass-card service-card service-card--animated detail-link-card">
                  <div className="service-card__icon service-card__icon--animated">{t.icon}</div>
                  <h3 className="service-card__title">{t.title}</h3>
                  <p className="service-card__desc">{t.count}</p>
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
              <img className="cta-card__bg-img" src={topic.img} alt="" loading="lazy" />
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Unlock everything on {topic.title}</h2>
              <p>Get full access to our guides, tutorials, and tools with a Nexggen membership.</p>
              <Link to="/pricing" className="btn btn--primary btn--lg btn--glow">
                View Plans <FaArrowRight />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
