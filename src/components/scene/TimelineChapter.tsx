"use client"
import { motion, MotionValue, useTransform } from "framer-motion"
import { CHAPTERS } from "@/data/chapters"

interface ChapterCardProps {
  chapter: typeof CHAPTERS[number]
  progress: MotionValue<number>
}

function ChapterCard({ chapter, progress }: ChapterCardProps) {
  if (chapter.phase !== "timeline") return null

  const [start, end] = chapter.progressRange
  const fadeInEnd = start + 0.04
  const fadeOutStart = end - 0.04

  const opacity = useTransform(
    progress,
    [start, fadeInEnd, fadeOutStart, end],
    [0, 1, 1, 0]
  )
  const y = useTransform(
    progress,
    [start, fadeInEnd],
    [30, 0]
  )

  const accent = (chapter as any).accent as string

  return (
    <motion.div
      style={{
        opacity,
        y,
        borderLeft: `3px solid ${accent}`,
        boxShadow: `-4px 0 20px ${accent}40`,
      }}
      className="absolute left-[8%] sm:left-[10%] top-1/2 -translate-y-1/2
                 w-[300px] sm:w-[380px]
                 bg-white/6 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8
                 pointer-events-auto"
      whileHover={{ y: -4, boxShadow: `0 20px 40px rgba(139,92,246,0.15), -4px 0 20px ${accent}40` }}
    >
      {/* Year */}
      <p className="font-mono text-xs text-white/50 mb-2 tracking-wider">
        {(chapter as any).year}
      </p>

      {/* Company */}
      <h2 className="text-2xl font-bold text-white/95 mb-1" style={{ fontFamily: 'var(--font-syne, sans-serif)' }}>
        {(chapter as any).company}
      </h2>

      {/* Role */}
      <p className="text-sm text-white/65 mb-4 leading-snug">
        {(chapter as any).role}
      </p>

      {/* Metrics */}
      <div className="flex flex-wrap gap-2">
        {((chapter as any).metrics as string[] | undefined ?? []).map((metric: string, i: number) => (
          <span
            key={i}
            className="bg-white/10 border border-white/15 rounded-lg px-3 py-1 font-mono text-xs text-white/80"
          >
            {metric}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export function TimelineChapter({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      {CHAPTERS.map((chapter) => (
        <ChapterCard key={chapter.id} chapter={chapter} progress={progress} />
      ))}
    </>
  )
}
