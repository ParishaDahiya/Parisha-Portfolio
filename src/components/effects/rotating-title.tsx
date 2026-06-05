"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RotatingTitleProps {
  titles: string[];
  interval?: number;
  className?: string;
}

export function RotatingTitle({
  titles,
  interval = 3000,
  className,
}: RotatingTitleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, interval);
    return () => clearInterval(timer);
  }, [titles.length, interval]);

  return (
    <span className={`inline-block relative ${className ?? ""}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={titles[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="gradient-text font-semibold"
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
