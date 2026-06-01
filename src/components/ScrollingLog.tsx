"use client";

import { AnimatePresence, motion } from "framer-motion";

interface Props {
  messages: string[];
  className?: string;
}

// pos 0 = top/oldest → pos 3 = bottom/newest
const OPACITY = [0.12, 0.28, 0.58, 1.0];
const LINES = 4;

export function ScrollingLog({ messages, className }: Props) {
  const start = Math.max(0, messages.length - LINES);
  const visible = messages.slice(start).map((text, i) => ({
    key: start + i,
    text,
    pos: i + Math.max(0, LINES - messages.length),
  }));

  return (
    <div
      className={className}
      style={{
        height: LINES * 18,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map(({ key, text, pos }) => (
          <motion.div
            key={key}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: OPACITY[pos] ?? 0.15,
              y: 0,
              transition: { duration: 0.25, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              y: -20,
              transition: { duration: 0.18, ease: "easeIn" },
            }}
            style={{
              height: 18,
              lineHeight: "18px",
              fontSize: 12,
              fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace",
              color: "#374151",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
