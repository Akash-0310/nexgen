import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaBullseye, FaEye, FaHeart, FaArrowRight, FaTrophy, FaStar, FaGlobe, FaUsers, FaLaptopHouse, FaGraduationCap, FaPlane, FaHandHoldingHeart, FaMugHot } from 'react-icons/fa';

const values = [
  { icon: <FaBullseye />, title: 'Mission', desc: 'To empower businesses with innovative digital solutions that drive measurable growth and lasting success.' },
  { icon: <FaEye />, title: 'Vision', desc: 'To be the global leader in digital transformation, setting the standard for excellence in technology solutions.' },
  { icon: <FaHeart />, title: 'Values', desc: 'Innovation, integrity, collaboration, and client-centricity guide everything we do. We believe in building lasting partnerships.' },
];

const stats = [
  { number: '500+', label: 'Projects Delivered' },
  { number: '150+', label: 'Happy Clients' },
  { number: '50+', label: 'Team Members' },
  { number: '12', label: 'Countries Served' },
  { number: '98%', label: 'Client Retention' },
  { number: '10+', label: 'Years Experience' },
];

const team = [
  { name: 'Alex Thompson', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face' },
  { name: 'Maria Garcia', role: 'CTO', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face' },
  { name: 'James Wilson', role: 'Design Lead', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face' },
  { name: 'Priya Patel', role: 'Engineering Lead', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face' },
  { name: 'Daniel Okafor', role: 'Head of Cloud', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face' },
  { name: 'Sofia Rossi', role: 'Head of Strategy', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face' },
  { name: 'Kenji Nakamura', role: 'Security Lead', img: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face' },
  { name: 'Lena Müller', role: 'Head of People', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face' },
];

const milestones = [
  { year: '2014', title: 'Founded', desc: 'Started with a team of 3 passionate developers in a tiny shared office.', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop' },
  { year: '2016', title: 'First Major Client', desc: 'Secured our first Fortune 500 partnership and grew the team to 15.', img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=250&fit=crop' },
  { year: '2018', title: '100 Projects', desc: 'Delivered our hundredth project and opened a dedicated design studio.', img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=250&fit=crop' },
  { year: '2019', title: 'Global Expansion', desc: 'Opened offices in London and Singapore to serve clients across time zones.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop' },
  { year: '2021', title: 'Cloud Practice Launched', desc: 'Became a certified cloud partner and tripled our infrastructure team.', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop' },
  { year: '2022', title: '500+ Projects', desc: 'Reached the milestone of 500 delivered projects across four continents.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop' },
  { year: '2024', title: 'AI Integration', desc: 'Launched AI-powered solutions and a dedicated machine-learning team.', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop' },
];

const awards = [
  { icon: <FaTrophy />, title: 'Agency of the Year', desc: 'Recognized by the Digital Excellence Awards three years running for outstanding client outcomes.' },
  { icon: <FaStar />, title: 'Top-Rated on Clutch', desc: 'A 4.9/5 average rating across 120+ verified client reviews on the world\'s leading B2B platform.' },
  { icon: <FaGlobe />, title: 'Best Global Workplace', desc: 'Certified as a Great Place to Work® across all of our offices for our culture and benefits.' },
  { icon: <FaUsers />, title: '1M+ Users Reached', desc: 'Products we\'ve built are used by more than a million people around the world every single day.' },
];

const perks = [
  { icon: <FaLaptopHouse />, title: 'Remote-First', desc: 'Work from anywhere. We\'ve been distributed since day one and built our culture around it.' },
  { icon: <FaGraduationCap />, title: 'Learning Budget', desc: 'An annual stipend for courses, conferences, and books — because we never stop growing.' },
  { icon: <FaPlane />, title: 'Unlimited PTO', desc: 'Take the time you need to rest and recharge. Great work comes from rested minds.' },
  { icon: <FaHandHoldingHeart />, title: 'Full Health Cover', desc: 'Comprehensive medical, dental, and mental-health support for you and your family.' },
  { icon: <FaMugHot />, title: 'Team Retreats', desc: 'We gather twice a year in a new city to build, celebrate, and connect in person.' },
  { icon: <FaHeart />, title: 'Equity for All', desc: 'Every full-time team member shares in the company\'s success through our equity program.' },
];

export default function About() {
  return (
    <>
      {/* Hero with office image */}
      <section className="page-hero page-hero--with-illustration">
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1"></div>
          <div className="hero__gradient-orb hero__gradient-orb--2"></div>
          <ParticleField />
        </div>
        <div className="container page-hero__split">
          <div className="page-hero__text">
            <AnimateOnScroll variant="fade-right">
              <span className="section__badge">About Us</span>
              <h1 className="page-hero__title">We're a Team of Digital Innovators</h1>
              <p className="page-hero__subtitle" style={{ margin: 0 }}>
                Since 2014, we've been helping businesses transform their digital presence and achieve
                extraordinary results through technology.
              </p>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <div className="page-hero__image-frame">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=450&fit=crop"
                alt="Our team collaborating"
                loading="eager"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Our Story section with image */}
      <section className="section">
        <div className="container">
          <div className="story__grid">
            <AnimateOnScroll variant="fade-right">
              <div className="story__image-frame">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=500&fit=crop"
                  alt="Modern office workspace"
                  loading="lazy"
                />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll variant="fade-left" delay={150}>
              <div className="story__content">
                <span className="section__badge">Our Story</span>
                <h2 className="section__title" style={{ textAlign: 'left' }}>From Startup to Industry Leader</h2>
                <p className="story__text">
                  What started as a three-person team in a small office has grown into a global technology
                  company with over 50 professionals. We've always believed that technology should
                  empower businesses, not complicate them.
                </p>
                <p className="story__text">
                  Our journey has been defined by our commitment to innovation, quality, and building
                  genuine partnerships with our clients. Every project we undertake is a reflection
                  of our passion for excellence.
                </p>
                <Link to="/contact" className="btn btn--primary btn--glow">
                  Work with Us <FaArrowRight />
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section section--stats">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">By the Numbers</span>
              <h2 className="section__title">A Decade of Impact</h2>
            </div>
          </AnimateOnScroll>
          <div className="stats__grid">
            {stats.map((stat, i) => (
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

      {/* Mission, Vision, Values */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">What Drives Us</span>
              <h2 className="section__title">Mission, Vision & Values</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {values.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 150} variant={['fade-right', 'fade-up', 'fade-left'][i]}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline with images */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Our Journey</span>
              <h2 className="section__title">Milestones</h2>
            </div>
          </AnimateOnScroll>
          <div className="timeline timeline--connected">
            {milestones.map((item, i) => (
              <AnimateOnScroll key={item.year} delay={i * 150} variant={i % 2 === 0 ? 'fade-right' : 'fade-left'}>
                <div className="timeline__item timeline__item--with-image glass-card">
                  <div className="timeline__dot"></div>
                  <div className="timeline__image">
                    <img src={item.img} alt={item.title} loading="lazy" />
                  </div>
                  <div className="timeline__content">
                    <span className="timeline__year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Recognition</span>
              <h2 className="section__title">Awards & Achievements</h2>
              <p className="section__subtitle">
                We're proud that our work — and the way we treat our people — keeps earning recognition
                from clients and the wider industry alike.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {awards.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 120} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Team with photos */}
      <section className="section">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Our Team</span>
              <h2 className="section__title">Meet the Experts</h2>
              <p className="section__subtitle">
                Our talented team brings together diverse expertise to deliver exceptional results.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="team__grid">
            {team.map((member, i) => (
              <AnimateOnScroll key={member.name} delay={i * 120} variant="scale">
                <div className="glass-card team-card team-card--animated team-card--with-photo">
                  <div className="team-card__photo-wrapper">
                    <img src={member.img} alt={member.name} loading="lazy" />
                    <div className="team-card__ring"></div>
                  </div>
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Nexggen / Perks */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Life at Nexggen</span>
              <h2 className="section__title">A Place People Love to Work</h2>
              <p className="section__subtitle">
                Great products are built by people who feel supported. Here's how we look after the
                team that looks after our clients.
              </p>
            </div>
          </AnimateOnScroll>
          <div className="services__grid">
            {perks.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 100} variant={i % 2 === 0 ? 'fade-up' : 'scale'}>
                <div className="glass-card service-card service-card--animated">
                  <div className="service-card__icon service-card__icon--animated">{item.icon}</div>
                  <h3 className="service-card__title">{item.title}</h3>
                  <p className="service-card__desc">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="section cta-section">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated">
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Want to Build the Future With Us?</h2>
              <p>We're always looking for talented people who care about craft and impact.</p>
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
