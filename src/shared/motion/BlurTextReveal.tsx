'use client';

import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/shared/lib/utils';
import { EDITORIAL_EASE } from './presets';

export interface BlurTextRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  mode?: 'word' | 'char';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function BlurTextReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger,
  mode = 'char',
  as: Tag = 'div',
}: BlurTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const resolvedStagger = stagger ?? (mode === 'char' ? 0.025 : 0.045);

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (mode === 'word') {
    return (
      <Tag className={className}>
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <motion.span
              initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.5,
                delay: delay + index * resolvedStagger,
                ease: EDITORIAL_EASE,
              }}
              className={cn('inline-block', wordClassName)}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </Tag>
    );
  }

  let charCursor = 0;

  return (
    <Tag className={className}>
      {words.map((word, wordIndex) => {
        const chars = Array.from(word);
        const startCursor = charCursor;
        charCursor += chars.length;

        return (
          <Fragment key={`${word}-${wordIndex}`}>
            <span className={cn('inline-block whitespace-nowrap', wordClassName)}>
              {chars.map((char, charIndex) => (
                <motion.span
                  key={`${wordIndex}-${charIndex}`}
                  initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.45,
                    delay: delay + (startCursor + charIndex) * resolvedStagger,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}