"use client"

import { TableIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface TablePreviewProps {
  sheet: string
  range: string
  data: any[][]
  onOpenModal?: () => void
}

export function TablePreview({ sheet, range, data, onOpenModal }: TablePreviewProps) {
  const maxPreviewRows = 5
  const previewData = data.slice(0, maxPreviewRows)
  const hasMore = data.length > maxPreviewRows

  return (
    <Card className="p-4 bg-secondary">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TableIcon className="size-4 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium">
              {sheet}!{range}
            </p>
            <p className="text-xs text-muted-foreground">
              {data.length} rows × {data[0]?.length || 0} columns
            </p>
          </div>
        </div>
        {onOpenModal && (
          <Button onClick={onOpenModal} size="sm" variant="outline">
            Open Full Table
          </Button>
        )}
      </div>

      <div className="border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              {previewData[0]?.map((_, colIndex) => (
                <TableHead key={colIndex} className="bg-muted">
                  Col {String.fromCharCode(65 + colIndex)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewData.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <TableCell key={colIndex} className="text-xs">
                    {cell?.value !== undefined ? String(cell.value) : ""}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {hasMore && (
        <p className="text-xs text-muted-foreground text-center mt-2">
          Showing {maxPreviewRows} of {data.length} rows
        </p>
      )}
    </Card>
  )
}
