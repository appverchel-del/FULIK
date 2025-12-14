"use client"

import { useState } from "react"
import { AlertCircle, CheckCircle, XCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface ConfirmActionProps {
  action: string
  details?: string
  sheet?: string
  range?: string
  value?: any
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmAction({ action, details, sheet, range, value, onConfirm, onCancel }: ConfirmActionProps) {
  const [status, setStatus] = useState<"pending" | "confirmed" | "cancelled">("pending")

  const handleConfirm = () => {
    setStatus("confirmed")
    onConfirm()
  }

  const handleCancel = () => {
    setStatus("cancelled")
    onCancel()
  }

  if (status === "confirmed") {
    return (
      <Alert className="border-green-500/50 bg-green-500/10">
        <CheckCircle className="size-4 text-green-600" />
        <AlertDescription className="text-sm">Action confirmed and executed</AlertDescription>
      </Alert>
    )
  }

  if (status === "cancelled") {
    return (
      <Alert className="border-red-500/50 bg-red-500/10">
        <XCircle className="size-4 text-red-600" />
        <AlertDescription className="text-sm">Action cancelled</AlertDescription>
      </Alert>
    )
  }

  return (
    <Card className="p-4 border-orange-500/50 bg-orange-500/10">
      <div className="flex items-start gap-3">
        <AlertCircle className="size-5 text-orange-600 shrink-0 mt-0.5" />
        <div className="flex-1 space-y-3">
          <div>
            <h4 className="font-medium text-sm mb-1">Confirmation Required</h4>
            <p className="text-sm text-muted-foreground">{action}</p>
            {details && <p className="text-xs text-muted-foreground mt-1">{details}</p>}
          </div>

          {sheet && range && (
            <div className="text-xs space-y-1 bg-background/50 rounded p-2">
              <div>
                <span className="font-medium">Sheet:</span> {sheet}
              </div>
              <div>
                <span className="font-medium">Range:</span> {range}
              </div>
              {value !== undefined && (
                <div>
                  <span className="font-medium">Value:</span>{" "}
                  {typeof value === "object" ? JSON.stringify(value) : String(value)}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleConfirm} size="sm" variant="default">
              Confirm
            </Button>
            <Button onClick={handleCancel} size="sm" variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
