import { getDatabase } from "./db"
import type { Thread } from "./types"

export function createThread(title: string): Thread {
  const db = getDatabase()
  const id = crypto.randomUUID()
  const now = Date.now()

  const thread: Thread = {
    id,
    title,
    created_at: now,
    updated_at: now,
  }

  db
    .prepare(
      `INSERT INTO threads (id, title, created_at, updated_at) VALUES (@id, @title, @created_at, @updated_at)`,
    )
    .run(thread as any)

  return thread
}

export function getThreads(): Thread[] {
  const db = getDatabase()
  const rows = db.prepare(`SELECT id, title, created_at, updated_at FROM threads ORDER BY updated_at DESC`).all()
  return rows as Thread[]
}

export function getThread(id: string): Thread | null {
  const db = getDatabase()
  const row = db.prepare(`SELECT id, title, created_at, updated_at FROM threads WHERE id = ?`).get(id)
  return (row as Thread) || null
}

export function updateThread(id: string, title: string): void {
  const db = getDatabase()
  const now = Date.now()
  db.prepare(`UPDATE threads SET title = ?, updated_at = ? WHERE id = ?`).run(title, now, id)
}

export function deleteThread(id: string): void {
  const db = getDatabase()
  db.prepare(`DELETE FROM messages WHERE thread_id = ?`).run(id)
  db.prepare(`DELETE FROM threads WHERE id = ?`).run(id)
}

export function touchThread(id: string): void {
  const db = getDatabase()
  const now = Date.now()
  db.prepare(`UPDATE threads SET updated_at = ? WHERE id = ?`).run(now, id)
}
