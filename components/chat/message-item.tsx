"use client"

import { User, Bot } from "lucide-react"
import { Card } from "@/components/ui/card"

interface MessageItemProps {
  message: any
  onTableOpen?: (data: any) => void
  highlight?: boolean
}

export function MessageItem({ message, onTableOpen, highlight = false }: MessageItemProps) {
  const isUser = message.role === "user"

  return (
    <div className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"} animate-in fade-in-0 slide-in-from-bottom-2`}>
      {!isUser && (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md glow-animated">
          <Bot className="size-5" />
        </div>
      )}
      <div className={`flex flex-col gap-2 max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        {message.content && (
          <Card
            className={`px-4 py-3 rounded-2xl shadow-md card-pop ${highlight ? "glow-animated ring-2 ring-offset-2 ring-primary/60" : ""} ${
              isUser
                ? "bg-animated animate-[rainbow_16s_linear_infinite] text-white"
                : "bg-card text-foreground border-gradient"
            }`}
          >
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
          </Card>
        )}
      </div>
      {isUser && (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md border-gradient">
          <User className="size-5" />
        </div>
      )}
    </div>
  )
}
