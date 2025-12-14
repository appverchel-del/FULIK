"use client"

import type React from "react"

import { formatDistanceToNow } from "date-fns"
import { MessageSquare, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ThreadItemProps {
  id: string
  title: string
  updatedAt: number
  isActive: boolean
  onClick: () => void
  onDelete: (id: string) => void
}

export function ThreadItem({ id, title, updatedAt, isActive, onClick, onDelete }: ThreadItemProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(id)
  }

  return (
    <div
      onClick={onClick}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2 cursor-pointer transition-colors ${
        isActive ? "border-gradient" : "hover:bg-accent/50"
      }`}
    >
      <MessageSquare className="size-4 shrink-0 text-muted-foreground" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate text-gradient text-gradient-animated">{title}</p>
        <p className="text-xs text-muted-foreground">{formatDistanceToNow(updatedAt, { addSuffix: true })}</p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 transition-opacity size-7 p-0 rounded-lg btn-pop"
      >
        <Trash2 className="size-3.5 text-destructive" />
      </Button>
    </div>
  )
}
