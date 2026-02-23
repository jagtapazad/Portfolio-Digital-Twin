"use client"
import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
}

const STARTER_QUESTIONS = [
  "What's your biggest product win?",
  "How did you handle 210M users at Meesho?",
  "What are you building at Berkeley?",
]

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isLoading])

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content,
    }
    const allMessages = [...messages, userMsg]
    setMessages(allMessages)
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: allMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!response.ok) throw new Error("API error")
      if (!response.body) throw new Error("No response body")

      const assistantId = (Date.now() + 1).toString()
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "" },
      ])

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let assistantContent = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        assistantContent += decoder.decode(value, { stream: true })
        const clean = assistantContent.replace(/^\d+:"?|"$/gm, "").replace(/\\n/g, "\n")
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: clean } : m
          )
        )
      }
    } catch (err) {
      console.error("Chat error:", err)
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleStarterClick = (question: string) => {
    setIsOpen(true)
    setTimeout(() => sendMessage(question), 100)
  }

  return (
    <div className="flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-[380px] h-[520px] flex flex-col
                       bg-white/6 backdrop-blur-2xl border border-white/12 rounded-2xl
                       overflow-hidden"
            style={{ boxShadow: "0 32px 64px rgba(0,0,0,0.6)" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <div
                className="w-10 h-10 rounded-full flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
              />
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-bold text-white/90"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  Azad Jagtap
                </p>
                <p className="text-xs text-white/50">AI/ML PM · Berkeley</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white/80 transition-colors p-1"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && !isLoading && (
                <div className="space-y-2">
                  <p className="text-xs text-white/40 text-center mb-4">
                    Ask me anything about my work
                  </p>
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleStarterClick(q)}
                      className="w-full text-left text-xs text-white/70 px-3 py-2
                                 bg-white/8 border border-white/15 rounded-xl
                                 hover:bg-white/14 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] text-sm rounded-2xl px-4 py-2 leading-relaxed ${
                      m.role === "user"
                        ? "bg-white/12 text-white/90"
                        : "text-white/80"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-1 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-white/40"
                        animate={{ y: [0, -6, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 m-3 px-4 py-3
                         bg-white/8 border border-white/15 rounded-xl"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-sm text-white/90
                           placeholder:text-white/35 outline-none"
                aria-label="Chat input"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40
                           rounded-lg p-1.5 transition-colors"
                aria-label="Send message"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger pill */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2.5 px-6 py-3 cursor-pointer
                   bg-white/8 backdrop-blur-md border border-white/15 rounded-full
                   text-white/80 text-sm transition-all duration-200
                   hover:bg-white/14"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Open chat with Azad"
      >
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Ask Azad anything →
      </motion.button>
    </div>
  )
}
