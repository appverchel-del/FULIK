import { getDatabase } from "./db"
import type { Message } from "./types"

export function createMessage(
  threadId: string,
  role: "user" | "assistant" | "system",
  content: string,
  toolInvocations?: any,
): Message {
  const db = getDatabase()
  const id = crypto.randomUUID()
  const now = Date.now()

  const message: Message = {
    id,
    thread_id: threadId,
    role,
    content,
    tool_invocations: toolInvocations ? JSON.stringify(toolInvocations) : undefined,
    created_at: now,
  }

  db
    .prepare(
      `INSERT INTO messages (id, thread_id, role, content, tool_invocations, created_at)
       VALUES (@id, @thread_id, @role, @content, @tool_invocations, @created_at)`,
    )
    .run(message as any)
  return message
}

export function getMessagesByThread(threadId: string): Message[] {
  const db = getDatabase()
  const rows = db
    .prepare(
      `SELECT id, thread_id, role, content, tool_invocations, created_at
       FROM messages
       WHERE thread_id = ?
       ORDER BY created_at ASC`,
    )
    .all(threadId)
  return rows as Message[]
}

export function deleteMessage(id: string): void {
  const db = getDatabase()
  db.prepare(`DELETE FROM messages WHERE id = ?`).run(id)
}
