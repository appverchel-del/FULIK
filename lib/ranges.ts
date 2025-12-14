export interface ParsedRange {
  sheet: string
  startCol: string
  startRow: number
  endCol: string
  endRow: number
  full: string
}

export function parseRangeNotation(notation: string): ParsedRange | null {
  // Match @Sheet1!A1:B3 or Sheet1!A1:B3
  const match = notation.match(/^@?([^!]+)!([A-Z]+)(\d+):([A-Z]+)(\d+)$/)

  if (!match) {
    // Try single cell notation @Sheet1!A1
    const singleMatch = notation.match(/^@?([^!]+)!([A-Z]+)(\d+)$/)
    if (singleMatch) {
      return {
        sheet: singleMatch[1],
        startCol: singleMatch[2],
        startRow: Number.parseInt(singleMatch[3]),
        endCol: singleMatch[2],
        endRow: Number.parseInt(singleMatch[3]),
        full: notation,
      }
    }
    return null
  }

  return {
    sheet: match[1],
    startCol: match[2],
    startRow: Number.parseInt(match[3]),
    endCol: match[4],
    endRow: Number.parseInt(match[5]),
    full: notation,
  }
}

export function columnToIndex(col: string): number {
  let index = 0
  for (let i = 0; i < col.length; i++) {
    index = index * 26 + (col.charCodeAt(i) - 64)
  }
  return index - 1
}

export function indexToColumn(index: number): string {
  let col = ""
  let num = index + 1
  while (num > 0) {
    const mod = (num - 1) % 26
    col = String.fromCharCode(65 + mod) + col
    num = Math.floor((num - mod) / 26)
  }
  return col
}
