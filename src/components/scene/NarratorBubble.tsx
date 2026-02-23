"use client"
import { motion, MotionValue, useTransform } from "framer-motion"

interface NarratorBubbleProps {
  progress: MotionValue<number>
  text: string
  progressRange: [number, number]
}

export function NarratorBubble({ progress, text, progressRange }: NarratorBubbleProps) {
  const [start, end] = progressRange
  const opacity = useTransform(progress,
    [start, start + 0.03, end - 0.03, end],
    [0, 1, 1, 0]
  )

  return (
    <motion.div
      style={{ opacity }}
      className="bg-black/50 backdrop-blur-md border border-white/10
                 rounded-xl px-4 py-3 text-white/75 text-xs leading-relaxed max-w-[180px]"
    >
      {text}
    </motion.div>
  )
}
