import { useState } from 'react';
import { Link } from 'react-router-dom';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { FAQIllustration, ParticleField } from '../components/Illustrations';
import { HiChevronDown } from 'react-icons/hi';
import { FaArrowRight } from 'react-icons/fa';

const faqData = [
  {
    category: 'General',
    questions: [
      { q: 'What services does Nexggen offer?', a: 'We offer a comprehensive range of digital services including web development, mobile app development, cloud solutions, cybersecurity, digital strategy consulting, and 24/7 technical support.' },
      { q: 'How long has Nexggen been in business?', a: 'Nexggen was founded in 2014 and has over 10 years of experience delivering digital solutions to businesses worldwide.' },
      { q: 'Do you work with startups or only enterprises?', a: 'We work with businesses of all sizes, from early-stage startups to Fortune 500 enterprises. Our solutions are tailored to meet the specific needs and budget of each client.' },
    ],
  },
  {
    category: 'Projects',
    questions: [
      { q: 'How long does a typical project take?', a: 'Project timelines vary based on complexity. A simple website may take 4-6 weeks, while complex web applications can take 3-6 months. We provide detailed timelines during our initial consultation.' },
      { q: 'What is your development process?', a: 'We follow an agile methodology with regular sprints, client check-ins, and iterative development. This ensures transparency, flexibility, and alignment with your goals throughout the project.' },
      { q: 'Do you provide post-launch support?', a: 'Yes, we offer comprehensive post-launch support packages including bug fixes, performance monitoring, feature updates, and 24/7 technical support to ensure your solution runs smoothly.' },
    ],
  },
  {
    category: 'Pricing',
    questions: [
      { q: 'How do you price your services?', a: 'We offer flexible pricing models including fixed-price projects, time-and-materials, and retainer arrangements. Pricing depends on project scope, complexity, and timeline. Contact us for a custom quote.' },
      { q: 'Do you offer free consultations?', a: 'Yes! We offer a free initial consultation to understand your needs, discuss potential solutions, and provide a preliminary estimate. There\'s no obligation to proceed.' },
      { q: 'What payment methods do you accept?', a: 'We accept bank transfers, credit cards, and can arrange milestone-based payment schedules for larger projects to make budgeting easier for your team.' },
      { q: 'Are there any hidden fees?', a: 'Never. Our proposals itemize every cost up front, and we flag any change in scope before doing the work — so the number you approve is the number you pay.' },
      { q: 'Do you offer retainers for ongoing work?', a: 'Yes. Many clients keep a monthly retainer with us for continuous improvements, support, and new features. It gives you priority access to your team and predictable budgeting.' },
    ],
  },
  {
    category: 'Technology',
    questions: [
      { q: 'What technologies do you work with?', a: 'Our core stack spans React, Next.js, Node.js, Python, and TypeScript on the front and back end, with PostgreSQL, MongoDB, and Redis for data. We deploy on AWS, Google Cloud, and Azure, and have deep experience with Docker, Kubernetes, and serverless architectures.' },
      { q: 'Can you work with our existing systems?', a: 'Absolutely. We frequently integrate with and modernize legacy systems, connect third-party APIs, and migrate data without disrupting your day-to-day operations.' },
      { q: 'Do you build with AI and machine learning?', a: 'Yes. We build everything from LLM-powered assistants and recommendation engines to predictive analytics and document automation, always with a focus on real business value rather than hype.' },
      { q: 'Who owns the code you write?', a: 'You do. Upon final payment, you receive full ownership of all source code, assets, and documentation, along with access to the repositories.' },
    ],
  },
  {
    category: 'Security & Compliance',
    questions: [
      { q: 'How do you handle data security?', a: 'Security is built into every stage of our process — encrypted data in transit and at rest, least-privilege access, regular dependency scanning, and penetration testing for sensitive projects. We follow OWASP best practices as standard.' },
      { q: 'Are you compliant with GDPR and other regulations?', a: 'Yes. We design with GDPR, CCPA, and HIPAA requirements in mind where relevant, and can sign Data Processing Agreements and NDAs before any work begins.' },
      { q: 'Will you sign an NDA?', a: 'Of course. We\'re happy to sign your NDA, or provide ours, before we discuss any confidential details of your project.' },
    ],
  },
  {
    category: 'Support',
    questions: [
      { q: 'What does 24/7 support actually include?', a: 'Our support packages cover proactive monitoring, incident response with guaranteed response times, bug fixes, security patches, and a real human you can reach any hour of the day.' },
      { q: 'What are your support response times?', a: 'Critical issues are acknowledged within 15 minutes and worked immediately. Standard requests are typically addressed within one business day, depending on your support tier.' },
      { q: 'Do you provide training for our team?', a: 'Yes. Every handover includes documentation and live training sessions so your team is confident managing and extending the product we\'ve built together.' },
    ],
  },
];

function FAQItem({ question, answer, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AnimateOnScroll delay={index * 80} variant="fade-up">
      <div className={`faq-item glass-card ${isOpen ? 'faq-item--open' : ''}`}>
        <button className="faq-item__question" onClick={() => setIsOpen(!isOpen)}>
          <span>{question}</span>
          <HiChevronDown className={`faq-item__icon ${isOpen ? 'faq-item__icon--open' : ''}`} />
        </button>
        <div className={`faq-item__answer ${isOpen ? 'faq-item__answer--open' : ''}`}>
          <p>{answer}</p>
        </div>
      </div>
    </AnimateOnScroll>
  );
}

export default function FAQ() {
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
              <span className="section__badge">FAQ</span>
              <h1 className="page-hero__title">Frequently Asked Questions</h1>
              <p className="page-hero__subtitle" style={{ margin: 0 }}>
                Find answers to common questions about our services, process, and pricing.
              </p>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll variant="fade-left" delay={200} className="page-hero__illustration">
            <FAQIllustration />
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {faqData.map((category, ci) => (
            <AnimateOnScroll key={category.category} delay={ci * 100} variant="fade-up">
              <div className="faq-category">
                <h2 className="faq-category__title">{category.category}</h2>
                <div className="faq-category__items">
                  {category.questions.map((item, qi) => (
                    <FAQItem key={item.q} question={item.q} answer={item.a} index={qi} />
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="section cta-section">
        <div className="container">
          <AnimateOnScroll variant="scale">
            <div className="cta-card glass-card cta-card--animated">
              <div className="cta-card__bg-shapes">
                <div className="cta-card__shape cta-card__shape--1"></div>
                <div className="cta-card__shape cta-card__shape--2"></div>
              </div>
              <h2>Still Have Questions?</h2>
              <p>Can't find what you're looking for? Our team is happy to help — reach out and we'll get back to you fast.</p>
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
