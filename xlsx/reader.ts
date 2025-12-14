import * as XLSX from "xlsx"
import { parseRangeNotation, columnToIndex } from "@/lib/ranges"
import type { RangeData, CellData } from "./types"

const XLSX_PATH = "data/example.xlsx"

export function readWorkbook(): XLSX.WorkBook {
  return XLSX.readFile(XLSX_PATH)
}

export function getSheetNames(): string[] {
  const workbook = readWorkbook()
  return workbook.SheetNames
}

export function readRange(rangeNotation: string): RangeData | null {
  const parsed = parseRangeNotation(rangeNotation)
  if (!parsed) {
    return null
  }

  const workbook = readWorkbook()
  const sheet = workbook.Sheets[parsed.sheet]

  if (!sheet) {
    return null
  }

  const startColIdx = columnToIndex(parsed.startCol)
  const endColIdx = columnToIndex(parsed.endCol)

  const data: CellData[][] = []

  for (let row = parsed.startRow; row <= parsed.endRow; row++) {
    const rowData: CellData[] = []
    for (let col = startColIdx; col <= endColIdx; col++) {
      const colLetter = String.fromCharCode(65 + col)
      const cellAddress = `${colLetter}${row}`
      const cell = sheet[cellAddress]

      if (cell) {
        rowData.push({
          value: cell.v,
          formula: cell.f,
          type: getCellType(cell),
        })
      } else {
        rowData.push({
          value: null,
          type: "string",
        })
      }
    }
    data.push(rowData)
  }

  return {
    sheet: parsed.sheet,
    range: `${parsed.startCol}${parsed.startRow}:${parsed.endCol}${parsed.endRow}`,
    data,
  }
}

function getCellType(cell: XLSX.CellObject): CellData["type"] {
  if (cell.f) return "formula"
  switch (cell.t) {
    case "n":
      return "number"
    case "b":
      return "boolean"
    case "d":
      return "date"
    default:
      return "string"
  }
}

export function readFullSheet(sheetName: string): any[][] {
  const workbook = readWorkbook()
  const sheet = workbook.Sheets[sheetName]

  if (!sheet) {
    return []
  }

  return XLSX.utils.sheet_to_json(sheet, { header: 1 })
}
