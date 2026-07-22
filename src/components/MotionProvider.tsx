"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export default function MotionProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.72 }}>
      {children}
    </MotionConfig>
  );
}
