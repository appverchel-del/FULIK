"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({ onSend, disabled, placeholder = "Type a message..." }: ChatInputProps) {
  const [input, setInput] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !disabled) {
      onSend(input.trim())
      setInput("")
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      const nextHeight = Math.min(textareaRef.current.scrollHeight, 70)
      textareaRef.current.style.height = `${nextHeight}px`
    }
  }, [input])

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-center h-[70px]">
      <div className="flex-1 h-full bg-muted/40 border-gradient rounded-2xl shadow-sm focus-within:shadow-md transition-all glow-animated">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="h-[70px] resize-none text-base bg-transparent border-0 focus-visible:ring-0 px-4 py-3"
          rows={2}
        />
      </div>
      <Button
        type="submit"
        size="icon"
        disabled={disabled || !input.trim()}
        className="group shrink-0 size-12 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-animated animate-[rainbow_12s_linear_infinite] text-white btn-pop"
      >
        <Send className="size-5 transition-transform group-hover:rotate-12" />
      </Button>
    </form>
  )
}
