"use client"
import { useScrollStory } from "@/hooks/useScrollStory"
import { AvatarGuide } from "@/components/scene/AvatarGuide"
import { TimelineChapter } from "@/components/scene/TimelineChapter"
import { FloatingOrbs } from "@/components/scene/FloatingOrbs"
import { ChatWidget } from "@/components/chat/ChatWidget"
import { ScrollHint, ProgressBar } from "@/components/scene/ScrollDriver"
import { motion, useTransform } from "framer-motion"

export default function Portfolio() {
  const { containerRef, smoothProgress, snapProgress } = useScrollStory()

  const chatOpacity = useTransform(snapProgress, [0.90, 0.97], [0, 1])
  const chatPointerEvents = useTransform(snapProgress, (v: number) => v > 0.90 ? "auto" : "none")

  const bgGradient = useTransform(
    smoothProgress,
    [0, 0.15, 0.63, 0.9, 1],
    [
      "radial-gradient(ellipse at 50% 60%, rgba(99,102,241,0.15) 0%, #08080f 70%)",
      "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.10) 0%, #08080f 70%)",
      "radial-gradient(ellipse at 20% 50%, rgba(139,92,246,0.15) 0%, #08080f 70%)",
      "radial-gradient(ellipse at 50% 60%, rgba(245,158,11,0.12) 0%, #08080f 70%)",
      "radial-gradient(ellipse at 50% 60%, rgba(139,92,246,0.20) 0%, #08080f 70%)",
    ]
  )

  return (
    <>
      <ProgressBar progress={snapProgress} />
      <div ref={containerRef} style={{ height: "900vh" }}>
        <div
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ background: "#08080f" }}
        >
          <motion.div
            style={{ background: bgGradient }}
            className="absolute inset-0"
          />
          <TimelineChapter progress={snapProgress} />
          <FloatingOrbs progress={smoothProgress} />
          <AvatarGuide progress={smoothProgress} />
          <motion.div
            style={{ opacity: chatOpacity, pointerEvents: chatPointerEvents }}
            className="absolute bottom-8 right-8 z-50"
          >
            <ChatWidget />
          </motion.div>
          <ScrollHint progress={snapProgress} />
        </div>
      </div>
    </>
  )
}
