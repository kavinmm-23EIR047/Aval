'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

/** Fade + rise into view once. */
export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

/** Words of a heading rise one after another. */
export function SplitHeading({ text, className = '', as: Tag = 'h2' }: { text: string; className?: string; as?: 'h1' | 'h2' }) {
  const words = text.split(' ');
  const M = Tag === 'h1' ? motion.h1 : motion.h2;
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true }} aria-label={text}
      variants={{ show: { transition: { staggerChildren: 0.07 } } }}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span className="inline-block" variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } } }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </M>
  );
}

/** Parallax wrapper — children drift as the section scrolls. */
export function Parallax({ children, speed = 60, className = '' }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <motion.div ref={ref} style={{ y }} className={className}>{children}</motion.div>;
}
