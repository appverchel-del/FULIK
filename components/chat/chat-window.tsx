"use client"

import type React from "react"
import { useChat } from "ai/react"
import { useEffect, useRef, useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageItem } from "./message-item"
import { ChatInput } from "./chat-input"
import { TableModal } from "@/components/tools/table-modal"
import { Bot } from "lucide-react"
import { ConfirmAction } from "@/components/tools/confirm-action"

interface ChatWindowProps {
  threadId: string
  initialMessages?: any[]
}

export function ChatWindow({ threadId, initialMessages = [] }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [tableModalData, setTableModalData] = useState<any>(null)
  const [pendingMention, setPendingMention] = useState<string>("")
  const [pendingConfirms, setPendingConfirms] = useState<
    Array<{ toolCallId: string; action: string; details?: string }>
  >([])
  const [highlightId, setHighlightId] = useState<string | null>(null)

  const { messages, append, isLoading, addToolOutput } = useChat({
    api: "/api/chat",
    body: { threadId },
    initialMessages,
    onError: (error) => {
      console.error("[v0] Chat error:", error)
    },
    onResponse: (response) => {
      console.log("[v0] Response received:", response.status)
      if (scrollRef.current) {
        const el = scrollRef.current
        el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
      }
    },
    onFinish: (message) => {
      console.log("[v0] Message finished:", message.content.substring(0, 50))
      if (scrollRef.current) {
        const el = scrollRef.current
        el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
      }
    },
    onToolCall: (toolCall: any) => {
      try {
        if (!toolCall?.dynamic) return
        const name = toolCall.toolName
        if (name === "requestDeleteConfirmation") {
          const { action, details } = toolCall.args || {}
          setPendingConfirms((prev) => [
            ...prev,
            { toolCallId: toolCall.toolCallId, action: action || "Delete thread", details },
          ])
        }
      } catch (e) {
        // Silent tool handler error
      }
    },
  })

  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
    }
    const last = messages[messages.length - 1]
    if (last?.id) {
      setHighlightId(last.id)
      const t = setTimeout(() => setHighlightId(null), 1500)
      return () => clearTimeout(t)
    }
  }, [messages])

  useEffect(() => {
    if (isLoading && scrollRef.current) {
      const el = scrollRef.current
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
    }
  }, [isLoading])

  const handleSend = async (message: string) => {
    console.log("[v0] Sending message:", message)
    const finalMessage = pendingMention ? `${message} ${pendingMention}` : message
    setPendingMention("")

    const id = crypto.randomUUID()
    await append({
      id,
      role: "user",
      content: finalMessage,
    })
    setHighlightId(id)
  }

  const handleTableOpen = (data: any) => {
    setTableModalData(data)
  }

  const handleTableClose = () => {
    setTableModalData(null)
  }

  const handleMentionInsert = (mention: string) => {
    setPendingMention(mention)
    setTableModalData(null)
  }

  const handleConfirmYes = async (toolCallId: string) => {
    setPendingConfirms((prev) => prev.filter((p) => p.toolCallId !== toolCallId))
    try {
      await fetch(`/api/threads?id=${threadId}`, { method: "DELETE" })
    } catch (e) {
      // Silent error
    }
    try {
      addToolOutput({
        toolCallId,
        toolName: "requestDeleteConfirmation",
        result: { confirmed: true, success: true, threadId },
      })
    } catch (e) {
      // Silent error
    }
  }

  const handleConfirmNo = (toolCallId: string) => {
    setPendingConfirms((prev) => prev.filter((p) => p.toolCallId !== toolCallId))
    try {
      addToolOutput({
        toolCallId,
        toolName: "requestDeleteConfirmation",
        result: { confirmed: false, success: false, threadId },
      })
    } catch (e) {
      // Silent error
    }
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <div className="size-8 rounded-full bg-primary flex items-center justify-center shadow-md glow-animated">
            <Bot className="size-5 text-primary-foreground" />
          </div>
          <h1 className="text-lg font-semibold text-gradient text-gradient-animated">ChatGPT Clone</h1>
        </div>
      </div>

      <ScrollArea className="flex-1 min-h-0 p-4" viewportRef={scrollRef}>
        <div className="space-y-6 max-w-4xl mx-auto py-6">
          {messages.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">Start a conversation by typing a message below</p>
            </div>
          )}
          {messages.map((message) => (
            <MessageItem key={message.id} message={message as any} onTableOpen={handleTableOpen} highlight={highlightId === message.id} />
          ))}
          {pendingConfirms.map((c) => (
            <ConfirmAction
              key={c.toolCallId}
              action={c.action}
              details={c.details}
              onConfirm={() => handleConfirmYes(c.toolCallId)}
              onCancel={() => handleConfirmNo(c.toolCallId)}
            />
          ))}
          {isLoading && (
            <div className="flex gap-4 items-start animate-in fade-in-0">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                <Bot className="size-5" />
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <span>Typing</span>
                <span className="inline-flex gap-1 pl-1">
                  <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="size-1.5 rounded-full bg-muted-foreground/70 animate-bounce" style={{ animationDelay: "300ms" }} />
                </span>
                <span>...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t border-border bg-card/50 backdrop-blur-sm px-6 py-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSend} disabled={isLoading} placeholder={pendingMention || "Type your message..."} />
        </div>
      </div>

      {tableModalData && (
        <TableModal
          open={!!tableModalData}
          onClose={handleTableClose}
          sheet={tableModalData.sheet}
          data={tableModalData.data}
          onMentionInsert={handleMentionInsert}
        />
      )}
    </div>
  )
}
