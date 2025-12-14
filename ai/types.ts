export interface ToolInvocation {
  toolCallId: string
  toolName: string
  args: any
  state: "call" | "result" | "partial-call"
  result?: any
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  toolInvocations?: ToolInvocation[]
}

export interface RangeReference {
  sheet: string
  range: string
  notation: string
}
