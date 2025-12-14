export interface CellData {
  value: any
  formula?: string
  type: "string" | "number" | "boolean" | "formula" | "date"
}

export interface RangeData {
  sheet: string
  range: string
  data: CellData[][]
}

export interface WriteRequest {
  sheet: string
  cell: string
  value: any
}
