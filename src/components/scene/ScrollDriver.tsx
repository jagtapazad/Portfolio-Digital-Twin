"use client"
import { motion, MotionValue, useTransform } from "framer-motion"

interface ScrollHintProps {
  progress: MotionValue<number>
}

export function ScrollHint({ progress }: ScrollHintProps) {
  const opacity = useTransform(progress, [0, 0.06], [1, 0])

  return (
    <motion.div
      style={{ opacity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2
                 text-white/40 text-sm flex flex-col items-center gap-2 z-30"
    >
      <span>scroll to begin</span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
      />
    </motion.div>
  )
}

interface ProgressBarProps {
  progress: MotionValue<number>
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const scaleX = useTransform(progress, [0, 1], [0, 1])

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: "left",
        background: "linear-gradient(to right, #8b5cf6, #a78bfa, #6366f1)",
        boxShadow: "0 0 8px rgba(139,92,246,0.6)",
      }}
      className="fixed top-0 left-0 right-0 h-0.5 z-50"
    />
  )
}
