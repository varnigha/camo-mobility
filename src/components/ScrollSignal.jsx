
import React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import "./ScrollSignal.css";

export default function ScrollSignal() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  const softenedProgress = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 28,
    mass: 0.35,
    restDelta: 0.001,
  });

  const progress = reduceMotion
    ? scrollYProgress
    : softenedProgress;

  const signalPosition = useTransform(
    progress,
    (value) => `${value * 100}%`
  );

  return (
    <div className="scroll-signal" aria-hidden="true">
      <motion.div
        className="scroll-signal__fill"
        style={{ scaleX: progress }}
      />

      <motion.span
        className="scroll-signal__spark"
        style={{ left: signalPosition }}
      />
    </div>
  );
}
