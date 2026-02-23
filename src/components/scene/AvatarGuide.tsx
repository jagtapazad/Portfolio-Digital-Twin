"use client"
import { motion, MotionValue, useTransform } from "framer-motion"

export function AvatarGuide({ progress }: { progress: MotionValue<number> }) {
  // Scale: full (1) → tiny corner (0.20) → full again (1)
  const scale = useTransform(progress,
    [0,    0.08, 0.15, 0.85, 0.93, 1  ],
    [1,    1,    0.20, 0.20, 1,    1  ]
  )
  // X: center → right edge → center
  const x = useTransform(progress,
    [0,    0.08, 0.15,   0.85,   0.93, 1  ],
    ["0%", "0%", "37vw", "37vw", "0%", "0%"]
  )
  // Y: center → bottom edge → center
  const y = useTransform(progress,
    [0,    0.08, 0.15,   0.85,   0.93, 1  ],
    ["0%", "0%", "32vh", "32vh", "0%", "0%"]
  )

  // Intro bubble: visible at start, fades out
  const introBubbleOpacity = useTransform(progress, [0, 0.05, 0.10], [1, 1, 0])
  // Narration bubble: visible during timeline
  const narratorOpacity = useTransform(progress, [0.13, 0.19, 0.82, 0.88], [0, 1, 1, 0])
  // Outro bubble: visible at end
  const outroBubbleOpacity = useTransform(progress, [0.88, 0.95, 1], [0, 1, 1])

  return (
    <motion.div
      style={{ x, y, scale }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="relative">

        {/* AVATAR — replace src with Azad's actual photo */}
        <div className="w-52 h-52 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-white/20
                        shadow-2xl shadow-violet-500/20">
          <img
            src="/avatar-placeholder.jpg"
            alt="Azad Jagtap"
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              if (target.parentElement) {
                target.parentElement.style.background = 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:white;font-size:48px;font-weight:bold;">AJ</div>'
              }
            }}
          />
        </div>

        {/* Subtle ring pulse when avatar is full size */}
        <motion.div
          className="absolute inset-0 rounded-full border border-violet-400/30"
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* INTRO SPEECH BUBBLE — top, large */}
        <motion.div
          style={{ opacity: introBubbleOpacity }}
          className="absolute -top-36 left-1/2 -translate-x-1/2 pointer-events-auto
                     bg-white/8 backdrop-blur-xl border border-white/15
                     rounded-2xl p-6 w-[280px] sm:w-[440px] text-white/90 text-base leading-relaxed"
        >
          "Hey, I'm Azad. I build AI products used by hundreds of millions of people.
          Scroll down and I'll walk you through my journey."
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2
                          w-4 h-4 bg-white/8 rotate-45 border-r border-b border-white/15" />
        </motion.div>

        {/* NARRATION BUBBLE — small, side, during timeline */}
        <motion.div
          style={{ opacity: narratorOpacity }}
          className="absolute top-0 -left-56 pointer-events-none
                     bg-black/50 backdrop-blur-md border border-white/10
                     rounded-xl px-4 py-3 w-44 text-white/75 text-xs leading-relaxed"
        >
          <NarratorText progress={progress} />
          <div className="absolute top-4 -right-2
                          w-3 h-3 bg-black/50 rotate-45 border-r border-t border-white/10" />
        </motion.div>

        {/* OUTRO SPEECH BUBBLE — top, large */}
        <motion.div
          style={{ opacity: outroBubbleOpacity }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 pointer-events-auto
                     bg-white/8 backdrop-blur-xl border border-white/15
                     rounded-2xl p-6 w-[280px] sm:w-[440px] text-white/90 text-base leading-relaxed"
        >
          "That's my story so far. Want to dig deeper? Ask me anything — I'm right here."
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2
                          w-4 h-4 bg-white/8 rotate-45 border-r border-b border-white/15" />
        </motion.div>

      </div>
    </motion.div>
  )
}

// Shows the right narration for the current scroll position
function NarratorText({ progress }: { progress: MotionValue<number> }) {
  const narrations = [
    { range: [0.15, 0.30], text: "IIT Kharagpur. Top 0.5% in India." },
    { range: [0.30, 0.42], text: "Mastercard. First taste of product at scale." },
    { range: [0.42, 0.52], text: "Built an AI startup. $50K ARR from scratch." },
    { range: [0.52, 0.63], text: "Standard Chartered. $2.2M in losses prevented." },
    { range: [0.63, 0.80], text: "Meesho. 210M users. Real AI at real scale." },
    { range: [0.80, 0.90], text: "Berkeley + GovernAIce. The current chapter." },
  ]

  return (
    <div className="relative h-10">
      {narrations.map((n, i) => (
        <NarrationItem key={i} progress={progress} range={n.range} text={n.text} />
      ))}
    </div>
  )
}

function NarrationItem({
  progress,
  range,
  text
}: {
  progress: MotionValue<number>
  range: number[]
  text: string
}) {
  const opacity = useTransform(progress,
    [range[0], range[0] + 0.03, range[1] - 0.03, range[1]],
    [0, 1, 1, 0]
  )
  return (
    <motion.span style={{ opacity }} className="absolute inset-0 text-xs text-white/80">
      {text}
    </motion.span>
  )
}
