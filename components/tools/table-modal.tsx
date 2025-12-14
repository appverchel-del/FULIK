"use client"

import { useState, useCallback } from "react"
import { X, Copy, Check } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"

interface TableModalProps {
  open: boolean
  onClose: () => void
  sheet: string
  data: any[][]
  onMentionInsert?: (mention: string) => void
}

interface CellSelection {
  startRow: number
  startCol: number
  endRow: number
  endCol: number
}

export function TableModal({ open, onClose, sheet, data, onMentionInsert }: TableModalProps) {
  const [selection, setSelection] = useState<CellSelection | null>(null)
  const [copied, setCopied] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const columnToLetter = (col: number): string => {
    let letter = ""
    let num = col + 1
    while (num > 0) {
      const mod = (num - 1) % 26
      letter = String.fromCharCode(65 + mod) + letter
      num = Math.floor((num - mod) / 26)
    }
    return letter
  }

  const getSelectionNotation = useCallback(
    (sel: CellSelection): string => {
      const startCol = columnToLetter(sel.startCol)
      const endCol = columnToLetter(sel.endCol)
      const startRow = sel.startRow + 1
      const endRow = sel.endRow + 1

      if (startCol === endCol && startRow === endRow) {
        return `@${sheet}!${startCol}${startRow}`
      }
      return `@${sheet}!${startCol}${startRow}:${endCol}${endRow}`
    },
    [sheet],
  )

  const handleCellMouseDown = (row: number, col: number) => {
    setIsDragging(true)
    setSelection({
      startRow: row,
      startCol: col,
      endRow: row,
      endCol: col,
    })
  }

  const handleCellMouseEnter = (row: number, col: number) => {
    if (isDragging && selection) {
      setSelection({
        ...selection,
        endRow: row,
        endCol: col,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const isCellSelected = (row: number, col: number): boolean => {
    if (!selection) return false

    const minRow = Math.min(selection.startRow, selection.endRow)
    const maxRow = Math.max(selection.startRow, selection.endRow)
    const minCol = Math.min(selection.startCol, selection.endCol)
    const maxCol = Math.max(selection.startCol, selection.endCol)

    return row >= minRow && row <= maxRow && col >= minCol && col <= maxCol
  }

  const handleCopyMention = () => {
    if (selection) {
      const mention = getSelectionNotation(selection)
      navigator.clipboard.writeText(mention)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)

      if (onMentionInsert) {
        onMentionInsert(mention)
      }
    }
  }

  const maxCols = Math.max(...data.map((row) => row.length))

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl h-[80vh] flex flex-col" onPointerUp={handleMouseUp}>
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              Spreadsheet: {sheet}
              {selection && (
                <Badge variant="secondary" className="font-mono text-xs">
                  {getSelectionNotation(selection)}
                </Badge>
              )}
            </DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon">
                <X className="size-4" />
              </Button>
            </DialogClose>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 border rounded-md">
          <div className="min-w-max" onMouseLeave={() => setIsDragging(false)}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="bg-muted w-12 text-center sticky left-0 z-10">#</TableHead>
                  {Array.from({ length: maxCols }, (_, i) => (
                    <TableHead key={i} className="bg-muted text-center min-w-[100px]">
                      {columnToLetter(i)}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    <TableCell className="bg-muted font-medium text-center sticky left-0 z-10">
                      {rowIndex + 1}
                    </TableCell>
                    {Array.from({ length: maxCols }, (_, colIndex) => {
                      const cell = row[colIndex]
                      const isSelected = isCellSelected(rowIndex, colIndex)

                      return (
                        <TableCell
                          key={colIndex}
                          className={`text-sm cursor-pointer select-none transition-colors ${
                            isSelected ? "bg-primary/20 border-primary" : "hover:bg-accent/50"
                          }`}
                          onMouseDown={() => handleCellMouseDown(rowIndex, colIndex)}
                          onMouseEnter={() => handleCellMouseEnter(rowIndex, colIndex)}
                        >
                          <div className="flex flex-col gap-0.5">
                            <span>{cell?.value !== undefined ? String(cell.value) : ""}</span>
                            {cell?.formula && (
                              <span className="text-xs text-muted-foreground font-mono">=​{cell.formula}</span>
                            )}
                          </div>
                        </TableCell>
                      )
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </ScrollArea>

        <div className="flex items-center justify-between pt-4 border-t">
          <p className="text-sm text-muted-foreground">
            {data.length} rows × {maxCols} columns
            {selection && " • Click and drag to select cells"}
          </p>
          {selection && (
            <Button onClick={handleCopyMention} size="sm" variant="default">
              {copied ? (
                <>
                  <Check className="size-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="size-4 mr-2" />
                  Copy Mention
                </>
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
