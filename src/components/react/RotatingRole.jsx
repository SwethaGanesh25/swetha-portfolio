import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const ROLES = ['Full Stack Developer', 'React Developer', 'Django REST Developer'];

export default function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom" aria-label={ROLES[0]}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ROLES[index]}
          aria-hidden="true"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="block bg-linear-to-r from-signal to-[#f7dc9c] bg-clip-text text-transparent"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}