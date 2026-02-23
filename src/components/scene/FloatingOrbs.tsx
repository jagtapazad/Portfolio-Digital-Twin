"use client"
import { motion, MotionValue, useTransform } from "framer-motion"
import { FLOATING_LINKS } from "@/data/floatingLinks"

interface OrbProps {
  link: typeof FLOATING_LINKS[number]
  progress: MotionValue<number>
  index: number
}

function Orb({ link, progress, index }: OrbProps) {
  const opacity = useTransform(progress, [0.10, 0.14, 0.86, 0.90], [0, 1, 1, 0])

  const floatDuration = 3 + index * 0.7
  const floatDelay = index * 0.4

  const sideStyle = link.side === "right"
    ? { right: "1.5rem" }
    : { left: "1.5rem" }

  return (
    <motion.a
      href={link.href}
      target={link.href.startsWith("http") ? "_blank" : "_self"}
      rel="noopener noreferrer"
      style={{
        opacity,
        position: "absolute",
        top: `${link.topPercent}%`,
        ...sideStyle,
        zIndex: 20,
      }}
      className="hidden sm:flex items-center gap-2.5
                 bg-white/8 backdrop-blur-md border border-white/15
                 rounded-2xl px-5 py-3 cursor-pointer
                 text-white/80 text-sm
                 transition-all duration-200
                 hover:bg-white/14 hover:scale-105"
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: floatDelay,
      }}
      aria-label={link.label}
    >
      <span className="text-base" role="img" aria-label={link.label}>{link.icon}</span>
      <span>{link.label}</span>
    </motion.a>
  )
}

export function FloatingOrbs({ progress }: { progress: MotionValue<number> }) {
  return (
    <>
      {FLOATING_LINKS.map((link, i) => (
        <Orb key={link.label} link={link} progress={progress} index={i} />
      ))}
    </>
  )
}
