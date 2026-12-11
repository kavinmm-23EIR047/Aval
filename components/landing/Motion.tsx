'use client';
import {
  motion, useAnimationFrame, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** Thin thread across the top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-pink via-pink to-gold" style={{ scaleX: x }} />;
}

/** The big pale periwinkle from the logo poster. Turns slowly; drifts with scroll and pointer. */
export function BigBloom({ size = 420, className = '', depth = 1, tint = '#F7E2EE' }: { size?: number; className?: string; depth?: number; tint?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [80 * depth, -80 * depth]);
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 18 }), sy = useSpring(py, { stiffness: 40, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => { px.set((e.clientX / innerWidth - 0.5) * 30 * depth); py.set((e.clientY / innerHeight - 0.5) * 30 * depth); };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [reduce, depth, px, py]);

  return (
    <motion.div ref={ref} aria-hidden className={`pointer-events-none absolute -z-10 ${className}`} style={{ y: reduce ? 0 : y, x: sx, translateY: sy, width: size, height: size }}>
      <motion.svg viewBox="-50 -50 100 100" className="h-full w-full" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 0 C -20 -8 -30 -40 -4 -44 C 20 -47 26 -24 12 -10 C 8 -5 4 -2 0 0Z" fill={tint} />
            <path d="M0 -4 Q -2 -22 -5 -36 M2 -5 Q 6 -18 8 -28" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".8" />
          </g>
        ))}
        <circle r="5" fill="#FBF1D6" />
      </motion.svg>
    </motion.div>
  );
}

/** Card that tilts toward the pointer, with a silk-like sheen sliding across it. */
export function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0), gx = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 180, damping: 16 }), sry = useSpring(ry, { stiffness: 180, damping: 16 });
  const sheen = useMotionTemplate`linear-gradient(115deg, transparent ${useTransform(gx, (v) => v - 25)}%, rgba(255,255,255,.55) ${gx}%, transparent ${useTransform(gx, (v) => v + 25)}%)`;
  const [hover, setHover] = useState(false);

  return (
    <motion.div className={`relative [transform-style:preserve-3d] ${className}`} style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        ry.set((fx - 0.5) * 12); rx.set((0.5 - fy) * 10); gx.set(fx * 100);
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => { rx.set(0); ry.set(0); setHover(false); }}>
      {children}
      {!reduce && <motion.span aria-hidden className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" style={{ backgroundImage: sheen }} animate={{ opacity: hover ? 1 : 0 }} />}
    </motion.div>
  );
}

/** Illustration unveiled upward inside a temple arch, then drifting gently while scrolling. */
export function ArchReveal({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div className="arch absolute inset-0 translate-x-3 -translate-y-3 border border-gold"
        initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: 0.5, duration: 0.9 }} />
      <motion.div className="arch relative aspect-[3/4] overflow-hidden bg-paper"
        initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }} animate={inView ? { clipPath: 'inset(0% 0 0 0)' } : undefined}
        transition={{ duration: 1.2, ease: [0.7, 0, 0.2, 1] }}>
        <motion.div className="absolute -inset-y-[8%] inset-x-0" style={reduce ? undefined : { y }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.25 }} animate={inView ? { scale: 1 } : undefined} transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1] }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Ribbon of words whose speed and direction follow the visitor's scrolling. */
export function VelocityRibbon({ items, className = '' }: { items: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${((v % 50) - 50) % 50}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    base.set(base.get() + dir.current * -2.2 * (delta / 1000) * (1 + Math.abs(f)));
  });

  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1].map((k) => (
          <span key={k} className="flex items-center">
            {row.map((t, i) => (
              <span key={i} className="flex items-center">
                <span className="px-6 text-[1.6rem] font-medium tracking-[-0.02em] leading-none md:text-[2.2rem]">{t}</span>
                <svg viewBox="-50 -50 100 100" className="h-6 w-6 md:h-7 md:w-7">
                  {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 C -20 -8 -30 -40 -4 -44 C 20 -47 26 -24 12 -10 C 8 -5 4 -2 0 0Z" fill="#E6B95C" />)}
                </svg>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Pulls gently toward the pointer. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: React.ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14 }), sy = useSpring(y, { stiffness: 200, damping: 14 });
  return (
    <motion.span className={`inline-block ${className}`} style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

/** Floating WhatsApp button: appears after the first screen, steps aside at the footer, with a soft pulse. */
export function FloatingWhatsApp({ href }: { href: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // visible after the first screen, hidden again once the footer (which has its own WhatsApp link) comes into view
    const on = () => {
      const footer = document.querySelector('footer');
      const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setShow(window.scrollY > window.innerHeight * 0.6 && footerTop > window.innerHeight - 40);
    };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (!href) return null;
  return (
    <motion.a href={href} target="_blank" rel="noreferrer" aria-label="Chat with Aval Boutiques on WhatsApp"
      className="fixed bottom-5 right-5 z-[65] grid h-14 w-14 place-items-center rounded-full bg-pink text-ivory shadow-[0_12px_30px_-10px_rgba(211,108,169,.8)] md:bottom-8 md:right-8"
      initial={false} animate={show ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
      <span className="absolute inset-0 animate-ping rounded-full bg-pink opacity-30 [animation-duration:2.4s]" aria-hidden />
      <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" /></svg>
    </motion.a>
  );
}

/** Headline words rising one after another when scrolled into view. */
export function RiseWords({ text, className = '', italicFrom }: { text: string; className?: string; italicFrom?: number }) {
  const words = text.split(' ');
  return (
    <motion.span className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.07 } } }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom" aria-hidden>
          <motion.span className={`inline-block ${italicFrom !== undefined && i >= italicFrom ? 'italic' : ''}`}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } } }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
