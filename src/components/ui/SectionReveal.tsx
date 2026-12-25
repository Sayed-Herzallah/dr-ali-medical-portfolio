import { useEffect, useRef, useState } from 'react';
import type { FC, ReactNode } from 'react';

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal: FC<SectionRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const reveal = () => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top >= window.innerHeight - 64 || bounds.bottom <= 0) return false;

      setIsVisible(true);
      observer.disconnect();
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
      return true;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
        window.removeEventListener('scroll', reveal);
        window.removeEventListener('resize', reveal);
      },
      { rootMargin: '0px 0px -64px 0px', threshold: 0.08 }
    );

    observer.observe(element);
    window.addEventListener('scroll', reveal, { passive: true });
    window.addEventListener('resize', reveal);
    reveal();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`section-reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};