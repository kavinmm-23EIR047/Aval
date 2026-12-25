'use client';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

export type CollectionItem = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  whatsappHref?: string;
};

type CardProps = {
  item: CollectionItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
};

function CollectionPageCard({ item, index, total, progress, reduce }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const flip = index % 2 === 1;

  // Extra upward slide-in as the page rises from the bottom of the screen
  const { scrollYProgress: entryProgress } = useScroll({
    target: cardRef,
    offset: ['start 98%', 'start 24%'],
  });
  const enterY = useTransform(entryProgress, [0, 1], [68, 0]);
  const enterOpacity = useTransform(entryProgress, [0, 0.35], [0.7, 1]);

  // Subtle depth recede as subsequent collection pages slide up over this page
  const step = 1 / total;
  const start = index * step;
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const stackScale = useTransform(progress, [start, 1], [1, targetScale]);
  const stackDim = useTransform(
    progress,
    [start, Math.min(1, start + step * 1.25)],
    [1, index === total - 1 ? 1 : 0.84],
  );

  return (
    <div
      ref={cardRef}
      id={`collection-${item.slug}`}
      className="sticky scroll-mt-24"
      style={{
        top: `calc(4.75rem + ${index * 12}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={
          reduce
            ? undefined
            : {
                y: enterY,
                opacity: enterOpacity,
                scale: stackScale,
                transformOrigin: 'top center',
              }
        }
        className="relative overflow-hidden border border-line bg-paper shadow-[0_-18px_48px_-24px_rgba(59,48,52,0.22),0_20px_50px_-32px_rgba(59,48,52,0.18)]"
      >
        {/* Layered page header strip */}
        <div className="flex items-center justify-between border-b border-line/80 bg-sandal/40 px-5 py-2.5 sm:px-8 md:px-12">
          <span className="text-xs font-semibold tabular-nums tracking-[0.12em] text-gold-deep">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="kicker text-[10px] text-berry">{item.name}</span>
        </div>

        <motion.div
          style={reduce ? undefined : { opacity: stackDim }}
          className="grid items-center gap-6 p-5 sm:p-8 md:grid-cols-12 md:gap-10 md:p-11 lg:gap-12 lg:p-12"
        >
          <div
            className={`relative mx-auto w-[60%] max-w-[12.5rem] sm:w-[68%] sm:max-w-[15rem] md:col-span-5 md:w-full md:max-w-[18.5rem] ${
              flip ? 'md:order-2 md:col-start-8' : ''
            }`}
          >
            <div className="relative">
              <div
                className="arch pointer-events-none absolute inset-0 translate-x-2.5 -translate-y-2.5 border border-gold sm:translate-x-3 sm:-translate-y-3"
                aria-hidden
              />
              <div className="arch relative aspect-[3/4] overflow-hidden bg-sandal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`Illustration for ${item.name}`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className={`md:col-span-6 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
            <h3 className="font-display text-[clamp(1.85rem,3.3vw,3rem)] leading-tight text-green">
              {item.name}
            </h3>
            <p className="mt-3 max-w-[50ch] text-[0.98rem] leading-[1.7] text-ink/90 md:mt-4 md:text-[1.06rem]">
              {item.description}
            </p>
            {item.whatsappHref && (
              <a
                href={item.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="link-line mt-5 inline-block text-[15px] text-green md:mt-6"
              >
                Ask about {item.name.toLowerCase()}
              </a>
            )}
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export function CollectionsShowcase({ items }: { items: CollectionItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  if (!items.length) return null;

  return (
    <div ref={containerRef} className="relative mt-10 flex flex-col gap-14 pb-6 sm:gap-20 md:mt-14 md:gap-28 md:pb-10">
      {items.map((item, i) => (
        <CollectionPageCard
          key={item.id}
          item={item}
          index={i}
          total={items.length}
          progress={scrollYProgress}
          reduce={reduce}
        />
      ))}
    </div>
  );
}

