"use client";

import { motion } from "motion/react";
import type React from "react";

export function AnimatedCard({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={className ?? "h-full"}
    >
      {children}
    </motion.div>
  );
}
