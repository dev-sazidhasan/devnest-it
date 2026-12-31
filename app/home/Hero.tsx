'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiArrowDown, HiArrowRight } from 'react-icons/hi';
import { RiSparkling2Line } from 'react-icons/ri';

const phrases = ['made to matter', 'built for people', 'ready to grow'];

const particles = [
  { x: '12%', y: '20%', delay: 0 },
  { x: '22%', y: '72%', delay: 1.2 },
  { x: '84%', y: '22%', delay: 0.6 },
  { x: '76%', y: '76%', delay: 1.8 },
  { x: '91%', y: '51%', delay: 0.9 },
  { x: '8%', y: '48%', delay: 1.5 },
];

function CyclingPhrase() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % phrases.length), 3200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="hero-phrase gradient-text">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-grid grid-pattern" />
        {particles.map(particle => (
          <motion.span
            key={`${particle.x}-${particle.y}`}
            className="hero-particle"
            style={{ left: particle.x, top: particle.y }}
            animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.35, 0.8] }}
            transition={{ duration: 4.5, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="eyebrow hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <RiSparkling2Line aria-hidden="true" />
          <span>Digital studio · Bangladesh</span>
        </motion.div>

        <motion.h1
          id="hero-title"
          className="hero-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Thoughtful digital work,
          <br />
          <CyclingPhrase />
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          We help turn ambitious ideas into clear, useful digital products—from the first sketch to the
          details that make them feel right.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
        >
          <a className="button-primary" href="#services">
            Explore our services <HiArrowRight aria-hidden="true" />
          </a>
          <a className="button-secondary" href="#about">
            How we work
          </a>
        </motion.div>

        <motion.a
          className="hero-scroll"
          href="#about"
          aria-label="Scroll to learn about DevNest IT"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span>Scroll to explore</span>
          <HiArrowDown aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
