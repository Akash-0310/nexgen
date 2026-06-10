import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { ParticleField } from '../components/Illustrations';
import { FaCheckCircle, FaArrowRight, FaShieldAlt, FaHeadset, FaSyncAlt } from 'react-icons/fa';

const plans = [
  {
    name: 'Monthly',
    tagline: 'Maximum flexibility — cancel anytime.',
    currency: '$',
    amount: '49',
    period: '/mo',
    billing: 'Billed monthly',
    cta: 'Get Started',
    to: '/contact',
    popular: false,
    features: [
      'Full access to all guides & documentation',
      'Complete video tutorial library',
      'Project templates & starter kits',
      'Monthly live webinars',
      'Community access',
      'Email support (48h response)',
    ],
  },
  {
    name: 'Annual',
    tagline: 'Best value for growing teams.',
    currency: '$',
    amount: '39',
    period: '/mo',
    billing: 'Billed $468/year · Save 20%',
    cta: 'Get Started',
    to: '/contact',
    popular: true,
    features: [
      'Everything in Monthly, plus:',
      '2 months free vs monthly billing',
      '1:1 onboarding session',
      'Priority support (24h response)',
      'Early access to new content & tools',
      'Downloadable whitepapers & research',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Tailored to your scale & compliance needs.',
    currency: '',
    amount: 'Custom',
    period: '',
    billing: 'Annual contract · Volume pricing',
    cta: 'Contact Sales',
    to: '/contact',
    popular: false,
    features: [
      'Everything in Annual, plus:',
      'Unlimited team seats & SSO',
      'Dedicated success manager',
      'Custom workshops & private training',
      'SLA-backed 24/7 priority support',
      'Security review (SOC 2, HIPAA, GDPR)',
    ],
  },
];

const includedInAll = [
  { icon: <FaSyncAlt />, title: '14-Day Free Trial', desc: 'Try any plan free for two weeks. No credit card required to start.' },
  { icon: <FaShieldAlt />, title: 'No Lock-In', desc: 'Cancel or change plans whenever you like — your content access is always yours.' },
  { icon: <FaHeadset />, title: 'Real Human Support', desc: 'Every plan comes with support from people who actually built the platform.' },
];

const faqs = [
  { q: 'Can I switch plans later?', a: 'Absolutely. You can upgrade, downgrade, or switch between monthly and annual billing at any time, and we\'ll prorate the difference.' },
  { q: 'What happens after the free trial?', a: 'You\'ll only be billed if you choose to continue. We\'ll remind you before the trial ends, and there\'s no charge if you cancel.' },
  { q: 'Do you offer discounts for startups or non-profits?', a: 'Yes — we offer special pricing for early-stage startups, non-profits, and students. Get in touch and we\'ll sort you out.' },
  { q: 'Is there a setup fee?', a: 'Never. The price you see is the price you pay. Enterprise plans are quoted upfront with no hidden costs.' },
];

export default function Pricing() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="hero__bg">
          <div className="hero__gradient-orb hero__gradient-orb--1"></div>
          <div className="hero__gradient-orb hero__gradient-orb--2"></div>
          <ParticleField />
        </div>
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimateOnScroll variant="fade-up">
            <span className="section__badge">Pricing</span>
            <h1 className="page-hero__title">Simple Plans, Serious Value</h1>
            <p className="page-hero__subtitle" style={{ margin: '0 auto', maxWidth: '640px' }}>
              Unlock our full library of resources, tools, and expert support. Choose the plan that
              fits your team — every one starts with a free 14-day trial.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Plans */}
      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="pricing__grid">
            {plans.map((plan, i) => (
              <AnimateOnScroll key={plan.name} delay={i * 120} variant={plan.popular ? 'scale' : 'fade-up'}>
                <div className={`glass-card pricing-card ${plan.popular ? 'pricing-card--popular' : ''}`}>
                  {plan.popular && <span className="pricing-card__badge">Most Popular</span>}
                  <h3 className="pricing-card__name">{plan.name}</h3>
                  <p className="pricing-card__tagline">{plan.tagline}</p>
                  <div className="pricing-card__price">
                    {plan.currency && <span className="pricing-card__currency">{plan.currency}</span>}
                    <span className="pricing-card__amount">{plan.amount}</span>
                    {plan.period && <span className="pricing-card__period">{plan.period}</span>}
                  </div>
                  <p className="pricing-card__billing">{plan.billing}</p>
                  <Link
                    to={plan.to}
                    className={`btn btn--full btn--lg ${plan.popular ? 'btn--primary btn--glow' : 'btn--outline'}`}
                  >
                    {plan.cta} <FaArrowRight />
                  </Link>
                  <ul className="check-list pricing-card__features">
                    {plan.features.map((f) => (
                      <li key={f}><FaCheckCircle /> <span>{f}</span></li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Included in all plans */}
      <section className="section section--accent">
        <div className="container">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Every Plan Includes</span>
              <h2 className="section__title">Peace of Mind, Built In</h2>
            </div>
          </AnimateOnScroll>
          <div className="services__grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {includedInAll.map((item, i) => (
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

      {/* Pricing FAQ */}
      <section className="section">
        <div className="container container--narrow">
          <AnimateOnScroll variant="fade-up">
            <div className="section__header">
              <span className="section__badge">Questions</span>
              <h2 className="section__title">Pricing FAQ</h2>
            </div>
          </AnimateOnScroll>
          <div className="faq-category__items">
            {faqs.map((item, i) => (
              <AnimateOnScroll key={item.q} delay={i * 80} variant="fade-up">
                <div className="glass-card pricing-faq">
                  <h3 className="pricing-faq__q">{item.q}</h3>
                  <p className="pricing-faq__a">{item.a}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated">
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Still not sure which plan?</h2>
              <p>Talk to our team and we'll help you find the right fit — no pressure, no sales pitch.</p>
              <Link to="/contact" className="btn btn--primary btn--lg btn--glow">
                Talk to Us <FaArrowRight />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
