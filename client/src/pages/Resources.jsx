import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { Link } from 'react-router-dom';
import { FaBook, FaVideo, FaFileAlt, FaTools, FaLightbulb, FaDownload, FaArrowRight } from 'react-icons/fa';

const resources = [
  { icon: <FaBook />, title: 'Documentation', desc: 'Comprehensive guides and API documentation for all our services and platforms.', tag: 'Guide', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop' },
  { icon: <FaVideo />, title: 'Video Tutorials', desc: 'Step-by-step video walkthroughs covering setup, configuration, and best practices.', tag: 'Video', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&h=400&fit=crop' },
  { icon: <FaFileAlt />, title: 'Case Studies', desc: 'Real-world examples of how we\'ve helped businesses achieve their digital goals.', tag: 'Case Study', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop' },
  { icon: <FaTools />, title: 'Developer Tools', desc: 'Free tools, templates, and starter kits to accelerate your development workflow.', tag: 'Tool', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop' },
  { icon: <FaLightbulb />, title: 'Blog & Insights', desc: 'Latest articles on technology trends, best practices, and industry insights.', tag: 'Article', img: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop' },
  { icon: <FaDownload />, title: 'Whitepapers', desc: 'In-depth research papers on emerging technologies and digital transformation strategies.', tag: 'Download', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop' },
];

const featured = [
  { title: 'The Complete Guide to Cloud Migration', category: 'Whitepaper', readTime: '15 min read', desc: 'Everything you need to know about planning and executing a successful cloud migration strategy.', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=340&fit=crop' },
  { title: 'Building Scalable Web Applications', category: 'Tutorial', readTime: '10 min read', desc: 'Learn the architecture patterns and best practices for building applications that scale.', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=340&fit=crop' },
  { title: 'Cybersecurity Best Practices for 2024', category: 'Article', readTime: '8 min read', desc: 'Stay ahead of threats with our comprehensive guide to modern cybersecurity practices.', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=340&fit=crop' },
];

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
                <div className="glass-card service-card service-card--with-image service-card--animated resource-card">
                  <span className="resource-card__tag">{item.tag}</span>
                  <div className="service-card__image">
                    <img src={item.img} alt={item.title} loading="lazy" />
                    <div className="service-card__image-overlay"></div>
                  </div>
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                  <span className="service-card__arrow"><FaArrowRight /></span>
                </div>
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
              <AnimateOnScroll key={item.title} delay={i * 150} variant={['fade-right', 'fade-up', 'fade-left'][i]}>
                <div className="glass-card featured-card featured-card--animated">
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
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter with background */}
      <section className="section">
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
              <p>Subscribe to our newsletter for the latest insights and resources.</p>
              <Link to="/contact" className="btn btn--primary btn--lg btn--glow">Subscribe Now <FaArrowRight /></Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
