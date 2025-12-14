export interface Thread {
  id: string
  title: string
  created_at: number
  updated_at: number
}

export interface Message {
  id: string
  thread_id: string
  role: "user" | "assistant" | "system"
  content: string
  tool_invocations?: string
  created_at: number
}

export interface DbThread {
  id: string
  title: string
  created_at: number
  updated_at: number
}

export interface DbMessage {
  id: string
  thread_id: string
  role: string
  content: string
  tool_invocations: string | null
  created_at: number
}
