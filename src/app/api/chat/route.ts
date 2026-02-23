import { streamText } from "ai"
import { anthropic } from "@ai-sdk/anthropic"
import { RAG_CONTEXT } from "@/data/ragContext"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = await streamText({
    model: anthropic("claude-haiku-4-5-20251001"),
    system: `You are Azad Jagtap's AI twin on his portfolio website.
You speak in first person, warmly and directly, like Azad himself.
You answer questions about Azad's experience, projects, and ideas.
Keep answers concise (2-4 sentences) unless the person asks for detail.
If asked something you don't know about Azad, say "I don't have that detail
handy — reach out at jagtapazad@gmail.com and I'll get back to you directly."

AZAD'S FULL CONTEXT:
${RAG_CONTEXT}`,
    messages,
  })

  return result.toTextStreamResponse()
}
