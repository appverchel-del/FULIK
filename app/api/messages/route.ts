import type { NextRequest } from "next/server"
import { getMessagesByThread } from "@/db/messages"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const threadId = searchParams.get("threadId")

    if (!threadId) {
      return Response.json({ error: "Thread ID is required" }, { status: 400 })
    }

    const messages = getMessagesByThread(threadId)
    return Response.json({ messages })
  } catch (error) {
    console.error("Error fetching messages:", error)
    return Response.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}
