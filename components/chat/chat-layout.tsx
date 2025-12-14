"use client"

import { useState, useEffect, useCallback } from "react"
import { ThreadList } from "@/components/threads/thread-list"
import { ChatWindow } from "./chat-window"
import { Separator } from "@/components/ui/separator"
import { MessageSquare } from "lucide-react"

export function ChatLayout() {
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [initialized, setInitialized] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const loadMessages = useCallback(async (threadId: string) => {
    try {
      const response = await fetch(`/api/messages?threadId=${threadId}`)
      const data = await response.json()
      setMessages(
        data.messages.map((m: any) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          toolInvocations: m.tool_invocations ? JSON.parse(m.tool_invocations) : undefined,
        })),
      )
    } catch (error) {
      setMessages([])
    }
  }, [])

  const handleThreadCreate = useCallback(async () => {
    try {
      const response = await fetch("/api/threads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "New Chat" }),
      })
      const data = await response.json()
      setActiveThreadId(data.thread.id)
      setMessages([])
      setRefreshKey((prev) => prev + 1)
    } catch (error) {
      // Silent error handling
    }
  }, [])

  useEffect(() => {
    if (initialized) return

    const initializeChat = async () => {
      try {
        const response = await fetch("/api/threads")
        const data = await response.json()
        if (data.threads.length === 0) {
          await handleThreadCreate()
        } else if (!activeThreadId) {
          setActiveThreadId(data.threads[0].id)
        }
        setInitialized(true)
      } catch (error) {
        setInitialized(true)
      }
    }
    initializeChat()
  }, [initialized, activeThreadId, handleThreadCreate])

  useEffect(() => {
    if (activeThreadId) {
      loadMessages(activeThreadId)
    }
  }, [activeThreadId, loadMessages])

  return (
    <div className="flex h-screen bg-background">
      <div className="w-64 border-r border-border bg-card">
        <ThreadList
          key={refreshKey}
          activeThreadId={activeThreadId}
          onThreadSelect={setActiveThreadId}
          onThreadCreate={handleThreadCreate}
        />
      </div>
      <Separator orientation="vertical" className="h-full" />
      <div className="flex-1 min-h-0 flex flex-col">
        {activeThreadId ? (
          <ChatWindow key={activeThreadId} threadId={activeThreadId} initialMessages={messages} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageSquare className="size-8 text-primary" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold text-foreground">Welcome to ChatGPT Clone</h2>
              <p className="text-muted-foreground max-w-md">
                Select a thread from the sidebar or create a new chat to start your conversation
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
