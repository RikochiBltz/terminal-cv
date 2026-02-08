import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bootSequence } from '../data/profile';

// ═══════════════════════════════════════════════════
//  Boot Screen — Fake system initialization
// ═══════════════════════════════════════════════════

export default function BootScreen({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let totalDelay = 0;

    bootSequence.forEach((item, idx) => {
      totalDelay += item.delay;
      setTimeout(() => {
        if (cancelled) return;
        setLines(prev => [...prev, item.text]);
        if (idx === bootSequence.length - 1) {
          setTimeout(() => {
            if (!cancelled) setDone(true);
          }, 600);
        }
      }, totalDelay);
    });

    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 500);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5 }}
        >
          <div className="boot-content">
            <div className="boot-logo">{'>'}_</div>
            <div className="boot-lines">
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`boot-line ${line.includes('[DONE]') ? 'boot-done' : ''}`}
                >
                  {line}
                </motion.div>
              ))}
            </div>
            <div className="boot-bar-container">
              <motion.div
                className="boot-bar"
                initial={{ width: 0 }}
                animate={{ width: `${(lines.length / bootSequence.length) * 100}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
