"use client"
import { useScroll, useSpring } from "framer-motion"
import { useRef } from "react"

export function useScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Cinematic smoothing — stiffness 40 = floaty camera feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  })

  // Snappier version for content fades
  const snapProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  })

  return { containerRef, smoothProgress, snapProgress, rawProgress: scrollYProgress }
}
