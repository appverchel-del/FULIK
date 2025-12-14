"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ThreadItem } from "./thread-item"
import type { Thread } from "@/db/types"

interface ThreadListProps {
  activeThreadId: string | null
  onThreadSelect: (threadId: string) => void
  onThreadCreate: () => void
}

export function ThreadList({ activeThreadId, onThreadSelect, onThreadCreate }: ThreadListProps) {
  const [threads, setThreads] = useState<Thread[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadThreads()
  }, [])

  async function loadThreads() {
    try {
      const response = await fetch("/api/threads")
      const data = await response.json()
      setThreads(
        data.threads.sort(
          (a: Thread, b: Thread) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
        ),
      )
    } catch (error) {
      // Silent error handling
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(threadId: string) {
    try {
      await fetch(`/api/threads?id=${threadId}`, { method: "DELETE" })
      setThreads((prev) => prev.filter((t) => t.id !== threadId))
      if (activeThreadId === threadId) {
        const remainingThreads = threads.filter((t) => t.id !== threadId)
        onThreadSelect(remainingThreads[0]?.id || "")
      }
    } catch (error) {
      // Silent error handling
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-sm text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-card/40 backdrop-blur-sm">
      <div className="p-4 border-b border-border">
        <Button onClick={onThreadCreate} className="w-full rounded-xl shadow-sm hover:shadow-md bg-animated animate-[rainbow_16s_linear_infinite] text-white btn-pop" size="default">
          <Plus className="size-4 mr-2" />
          New Chat
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {threads.length === 0 && (
            <div className="p-4 text-center">
              <p className="text-xs text-muted-foreground">No chats yet</p>
            </div>
          )}
          {threads.map((thread) => (
            <ThreadItem
              key={thread.id}
              id={thread.id}
              title={thread.title}
              updatedAt={thread.updated_at}
              isActive={thread.id === activeThreadId}
              onClick={() => onThreadSelect(thread.id)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
