import { useEffect, useRef } from 'react';

export default function AnimateOnScroll({ children, className = '', delay = 0, variant = 'fade-up' }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-in');
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`animate-on-scroll animate--${variant} ${className}`}>
      {children}
    </div>
  );
}
