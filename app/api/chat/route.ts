import { OpenAIStream, StreamingTextResponse } from "ai"
import OpenAI from "openai"
import { SYSTEM_PROMPT } from "@/ai/systemPrompt"
import { createMessage } from "@/db/messages"
import { touchThread } from "@/db/threads"

export const runtime = "nodejs"
export const maxDuration = 30
export const dynamic = "force-dynamic"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
})

export async function POST(req: Request) {
  try {
    console.log("Chat API called")
    const body = await req.json()
    const { messages, threadId } = body
    console.log("Thread ID:", threadId)
    console.log("Messages count:", messages.length)

    if (!threadId) {
      return new Response(JSON.stringify({ error: "Thread ID is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const userMessage = messages[messages.length - 1]
    if (userMessage?.role === "user") {
      const content = userMessage.content || ""
      console.log("User message:", content)
      createMessage(threadId, "user", content)
      touchThread(threadId)
    }

    console.log("Calling OpenAI API...")
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    })
    console.log("OpenAI API response received, starting stream...")

    const stream = OpenAIStream(response, {
      async onCompletion(completion) {
        console.log("Stream completed, saving assistant message:", completion.substring(0, 50))
        createMessage(threadId, "assistant", completion)
        touchThread(threadId)
      },
    })

    return new StreamingTextResponse(stream)
  } catch (error: any) {
    console.error("Chat API error:", error)
    return new Response(JSON.stringify({ error: error.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
