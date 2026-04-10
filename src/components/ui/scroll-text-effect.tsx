import { useEffect, useRef, useState } from 'react';
import { TextEffect } from './text-effect';

interface ScrollTextEffectProps {
  children: string;
  per?: 'word' | 'char' | 'line';
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  preset?: 'blur' | 'shake' | 'scale' | 'fade' | 'slide';
  delay?: number;
}

export function ScrollTextEffect({
  children,
  per = 'char',
  as = 'p',
  className,
  preset = 'blur',
  delay = 0,
}: ScrollTextEffectProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div ref={ref} style={{ minHeight: 'fit-content', display: 'contents' }}>
      <TextEffect
        per={per}
        as={as}
        preset={preset}
        className={className}
        delay={delay}
        trigger={isVisible}
      >
        {children}
      </TextEffect>
    </div>
  );
}
