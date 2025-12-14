import * as XLSX from "xlsx"
import { parseRangeNotation, columnToIndex } from "@/lib/ranges"
import { readWorkbook } from "./reader"
import type { WriteRequest } from "./types"

const XLSX_PATH = "data/example.xlsx"

export function writeCell(request: WriteRequest): boolean {
  try {
    const workbook = readWorkbook()
    const sheet = workbook.Sheets[request.sheet]

    if (!sheet) {
      return false
    }

    sheet[request.cell] = { v: request.value, t: typeof request.value === "number" ? "n" : "s" }

    XLSX.writeFile(workbook, XLSX_PATH)
    return true
  } catch (error) {
    console.error("Error writing to XLSX:", error)
    return false
  }
}

export function writeRange(sheet: string, rangeNotation: string, data: any[][]): boolean {
  try {
    const parsed = parseRangeNotation(rangeNotation)
    if (!parsed) {
      return false
    }

    const workbook = readWorkbook()
    const worksheet = workbook.Sheets[sheet]

    if (!worksheet) {
      return false
    }

    const startColIdx = columnToIndex(parsed.startCol)

    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].length; j++) {
        const row = parsed.startRow + i
        const col = String.fromCharCode(65 + startColIdx + j)
        const cellAddress = `${col}${row}`
        worksheet[cellAddress] = {
          v: data[i][j],
          t: typeof data[i][j] === "number" ? "n" : "s",
        }
      }
    }

    XLSX.writeFile(workbook, XLSX_PATH)
    return true
  } catch (error) {
    console.error("Error writing range to XLSX:", error)
    return false
  }
}
