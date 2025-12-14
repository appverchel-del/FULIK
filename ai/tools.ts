import { readRange, readFullSheet } from "@/xlsx/reader"
import { writeCell, writeRange } from "@/xlsx/writer"

export const tools = [
  {
    name: "readSpreadsheetRange",
    description: "Read data from a spreadsheet range. Use notation like Sheet1!A1:B3 or @Sheet1!A1:B3",
    parameters: {
      type: "object",
      properties: {
        range: {
          type: "string",
          description: "The range notation, e.g., Sheet1!A1:B3",
        },
      },
      required: ["range"],
    },
  },
  {
    name: "requestWriteConfirmation",
    description:
      "Request user confirmation before writing data to the spreadsheet. ALWAYS use this before writeSpreadsheetCell or writeSpreadsheetRange.",
    parameters: {
      type: "object",
      properties: {
        action: {
          type: "string",
          description: "Description of what will be written",
        },
        sheet: {
          type: "string",
          description: "Sheet name",
        },
        range: {
          type: "string",
          description: "Cell or range to write to",
        },
        value: {
          description: "Value to write",
        },
      },
      required: ["action", "sheet", "range", "value"],
    },
  },
  {
    name: "writeSpreadsheetCell",
    description: "Write data to a single spreadsheet cell. Should only be called after confirmation.",
    parameters: {
      type: "object",
      properties: {
        sheet: {
          type: "string",
          description: "Sheet name",
        },
        cell: {
          type: "string",
          description: "Cell address, e.g., A1",
        },
        value: {
          description: "Value to write",
        },
        confirmed: {
          type: "boolean",
          description: "Whether user confirmed the action",
          default: false,
        },
      },
      required: ["sheet", "cell", "value"],
    },
  },
  {
    name: "writeSpreadsheetRange",
    description: "Write data to a spreadsheet range. Should only be called after confirmation.",
    parameters: {
      type: "object",
      properties: {
        sheet: {
          type: "string",
          description: "Sheet name",
        },
        range: {
          type: "string",
          description: "Range notation, e.g., A1:B3",
        },
        data: {
          type: "array",
          items: {
            type: "array",
          },
          description: "2D array of values to write",
        },
        confirmed: {
          type: "boolean",
          description: "Whether user confirmed the action",
          default: false,
        },
      },
      required: ["sheet", "range", "data"],
    },
  },
  {
    name: "requestDeleteConfirmation",
    description: "Request user confirmation before deleting data. ALWAYS use this before any delete operation.",
    parameters: {
      type: "object",
      properties: {
        action: {
          type: "string",
          description: "Description of what will be deleted",
        },
        details: {
          type: "string",
          description: "Additional details about the deletion",
        },
        threadId: {
          type: "string",
          description: "Thread ID to delete (optional, can be inferred)",
        },
      },
      required: ["action", "details"],
    },
  },
  {
    name: "getSheetPreview",
    description: "Get a preview of an entire sheet to display to the user",
    parameters: {
      type: "object",
      properties: {
        sheet: {
          type: "string",
          description: "Sheet name",
        },
        maxRows: {
          type: "number",
          description: "Maximum rows to return",
          default: 100,
        },
      },
      required: ["sheet"],
    },
  },
]

export const toolExecutors: Record<string, (args: any) => Promise<any>> = {
  readSpreadsheetRange: async ({ range }) => {
    const data = readRange(range)
    if (!data) {
      return { error: "Could not read range" }
    }
    return { success: true, data }
  },

  requestWriteConfirmation: async ({ action, sheet, range, value }) => {
    return {
      requiresConfirmation: true,
      action,
      sheet,
      range,
      value,
      message: `Do you want to ${action}?`,
    }
  },

  writeSpreadsheetCell: async ({ sheet, cell, value, confirmed }) => {
    if (!confirmed) {
      return { error: "Action not confirmed by user" }
    }

    const success = writeCell({ sheet, cell, value })
    if (success) {
      return { success: true, message: `Successfully wrote ${value} to ${sheet}!${cell}` }
    }
    return { error: "Failed to write to spreadsheet" }
  },

  writeSpreadsheetRange: async ({ sheet, range, data, confirmed }) => {
    if (!confirmed) {
      return { error: "Action not confirmed by user" }
    }

    const success = writeRange(sheet, range, data)
    if (success) {
      return { success: true, message: `Successfully wrote data to ${sheet}!${range}` }
    }
    return { error: "Failed to write to spreadsheet" }
  },

  requestDeleteConfirmation: async ({ action, details }) => {
    return {
      requiresConfirmation: true,
      action,
      details,
      message: `Do you want to ${action}?`,
    }
  },

  getSheetPreview: async ({ sheet, maxRows = 100 }) => {
    const data = readFullSheet(sheet)
    const limited = data.slice(0, maxRows)
    return {
      success: true,
      sheet,
      rows: limited.length,
      data: limited,
    }
  },
}
