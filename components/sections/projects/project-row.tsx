'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Project } from './projects-data';

const slide = {
  closed: { width: 0 },
  open: { width: 'auto' },
};

interface ProjectRowProps extends Project {
  /**
   * How the small image between the title halves behaves.
   * - `open`: always shown (touch layouts, where hover never fires).
   * - `hover`: slides open on hover (desktop under reduced motion).
   * - `off`: not drawn; the section shows a floating preview instead.
   */
  inline: 'open' | 'hover' | 'off';
  /** Tells the section which row the cursor is on, for the floating preview. */
  onHoverChange?: (hovered: boolean) => void;
}

export default function ProjectRow({
  title1,
  title2,
  discipline,
  year,
  href,
  image,
  inline,
  onHoverChange,
}: ProjectRowProps) {
  const [isActive, setIsActive] = useState(false);
  const reduceMotion = useReducedMotion();
  const external = href?.startsWith('http');
  const hoverable = inline !== 'open';
  const isOpen = inline === 'open' || (inline === 'hover' && isActive);

  const content = (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-1">
        <span>{title1}</span>

        {/* Only the image moves; the two title halves stay put around it. */}
        {inline !== 'off' && (
        <motion.span
          variants={slide}
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="inline-block h-[0.85em] overflow-hidden align-middle"
        >
          <Image
            src={image}
            alt={`${title1} ${title2}, ${discipline}`}
            width={320}
            height={200}
            sizes="320px"
            className="mx-3 h-full w-auto max-w-none rounded-lg object-cover"
          />
        </motion.span>
        )}

        <span className="flex items-center gap-3">
          {title2}
          {external && (
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-7 sm:w-7"
            />
          )}
        </span>
      </div>

      <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-foreground/50 sm:text-sm">
        <span>{discipline}</span>
        <span aria-hidden="true">·</span>
        <span>{year}</span>
      </div>
    </>
  );

  const rowClass =
    'group flex flex-col items-center gap-3 border-b border-foreground/15 py-8 text-center font-display text-[clamp(1.75rem,6vw,4.5rem)] leading-[1.1] tracking-tight transition-colors duration-300 hover:text-foreground/90 sm:py-10';

  return (
    // The row itself had no entrance at all, so on a phone (where the hover
    // reveal never fires) the whole section arrived completely static.
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileTap={reduceMotion || hoverable ? undefined : { scale: 0.99 }}
      onMouseEnter={() => {
        setIsActive(true);
        onHoverChange?.(true);
      }}
      onMouseLeave={() => {
        setIsActive(false);
        onHoverChange?.(false);
      }}
    >
      {href ? (
        <Link
          href={href}
          className={rowClass}
          {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {content}
        </Link>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </motion.div>
  );
}
