import { useState } from 'react';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { FAQIllustration, ParticleField } from '../components/Illustrations';
import { HiChevronDown } from 'react-icons/hi';

const faqData = [
  {
    category: 'General',
    questions: [
      { q: 'What services does NexGen offer?', a: 'We offer a comprehensive range of digital services including web development, mobile app development, cloud solutions, cybersecurity, digital strategy consulting, and 24/7 technical support.' },
      { q: 'How long has NexGen been in business?', a: 'NexGen was founded in 2014 and has over 10 years of experience delivering digital solutions to businesses worldwide.' },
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
    </>
  );
}
