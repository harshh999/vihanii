"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useI18n } from "@/lib/i18n/LanguageContext";

const WORD_KEYS = [
  "reliable",
  "durable",
  "strong",
  "export_ready",
  "load_tested",
  "built_to_last",
];

export default function RotatingWord() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORD_KEYS.length), 2500);
    return () => clearInterval(t);
  }, [reduce]);

  const word = t(`footer.rotating.${WORD_KEYS[i]}`);

  return (
    <span className="relative inline-block min-w-[9ch] h-[1.1em] leading-[1.1] align-bottom overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORD_KEYS[i]}
          initial={reduce ? false : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduce ? undefined : { y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-[#88C4DA]"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
