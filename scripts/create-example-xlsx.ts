import * as XLSX from "xlsx"
import * as path from "path"
import * as fs from "fs"

const dataDir = path.join(process.cwd(), "data")

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const workbook = XLSX.utils.book_new()

// Create Sales Data sheet
const salesData = [
  ["Product", "Price", "Quantity", "Total", "Date"],
  ["Laptop", 999.99, 5, "=B2*C2", "2024-01-15"],
  ["Mouse", 29.99, 15, "=B3*C3", "2024-01-16"],
  ["Keyboard", 79.99, 8, "=B4*C4", "2024-01-17"],
  ["Monitor", 299.99, 3, "=B5*C5", "2024-01-18"],
  ["Headphones", 149.99, 10, "=B6*C6", "2024-01-19"],
  ["Webcam", 89.99, 6, "=B7*C7", "2024-01-20"],
  ["", "", "Total:", "=SUM(D2:D7)", ""],
]

const salesSheet = XLSX.utils.aoa_to_sheet(salesData)
XLSX.utils.book_append_sheet(workbook, salesSheet, "Sales")

// Create Contacts sheet
const contactsData = [
  ["Name", "Email", "Phone", "Company", "Status"],
  ["John Doe", "john@example.com", "+1-555-0101", "Tech Corp", "Active"],
  ["Jane Smith", "jane@example.com", "+1-555-0102", "Design Co", "Active"],
  ["Bob Johnson", "bob@example.com", "+1-555-0103", "Dev Ltd", "Inactive"],
  ["Alice Brown", "alice@example.com", "+1-555-0104", "Data Inc", "Active"],
  ["Charlie Wilson", "charlie@example.com", "+1-555-0105", "Cloud Systems", "Active"],
]

const contactsSheet = XLSX.utils.aoa_to_sheet(contactsData)
XLSX.utils.book_append_sheet(workbook, contactsSheet, "Contacts")

// Create Inventory sheet
const inventoryData = [
  ["Item ID", "Item Name", "Stock", "Min Stock", "Status"],
  ["INV001", "Widget A", 45, 20, '=IF(C2<D2,"Low","OK")'],
  ["INV002", "Widget B", 15, 20, '=IF(C3<D3,"Low","OK")'],
  ["INV003", "Widget C", 78, 30, '=IF(C4<D4,"Low","OK")'],
  ["INV004", "Widget D", 23, 25, '=IF(C5<D5,"Low","OK")'],
  ["INV005", "Widget E", 91, 40, '=IF(C6<D6,"Low","OK")'],
]

const inventorySheet = XLSX.utils.aoa_to_sheet(inventoryData)
XLSX.utils.book_append_sheet(workbook, inventorySheet, "Inventory")

const xlsxPath = path.join(dataDir, "example.xlsx")
XLSX.writeFile(workbook, xlsxPath)

console.log(`[v0] Created example XLSX file at: ${xlsxPath}`)
