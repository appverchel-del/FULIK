import type { NextRequest } from "next/server"
import { createThread, getThreads, deleteThread, updateThread } from "@/db/threads"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const threads = getThreads()
    return Response.json({ threads })
  } catch (error) {
    console.error("Error fetching threads:", error)
    return Response.json({ error: "Failed to fetch threads" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title } = await req.json()

    if (!title) {
      return Response.json({ error: "Title is required" }, { status: 400 })
    }

    const thread = createThread(title)
    return Response.json({ thread })
  } catch (error) {
    console.error("Error creating thread:", error)
    return Response.json({ error: "Failed to create thread" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, title } = await req.json()

    if (!id || !title) {
      return Response.json({ error: "ID and title are required" }, { status: 400 })
    }

    updateThread(id, title)
    return Response.json({ success: true })
  } catch (error) {
    console.error("Error updating thread:", error)
    return Response.json({ error: "Failed to update thread" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return Response.json({ error: "ID is required" }, { status: 400 })
    }

    deleteThread(id)
    return Response.json({ success: true })
  } catch (error) {
    console.error("Error deleting thread:", error)
    return Response.json({ error: "Failed to delete thread" }, { status: 500 })
  }
}
