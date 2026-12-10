import * as XLSX from "xlsx";

export const BULK_PRODUCT_HEADERS = [
  "id",
  "title",
  "titlePl",
  "description",
  "descriptionPl",
  "categoryId",
  "make",
  "model",
  "yearRange",
  "oemNumber",
  "position",
  "condition",
  "finish",
  "price",
  "tag",
  "image",
  "specifications",
] as const;

export type BulkProductColumn =
  | (typeof BULK_PRODUCT_HEADERS)[number]
  | "subcategoryId"
  | "brochure";

export interface SpecItem {
  name: string;
  value: string;
  order: number;
}

const HEADER_ALIASES: Record<string, BulkProductColumn> = {
  id: "id",
  productid: "id",
  title: "title",
  producttitle: "title",
  name: "title",
  productname: "title",
  titlepl: "titlePl",
  producttitlepl: "titlePl",
  polish_title: "titlePl",
  description: "description",
  productdescription: "description",
  desc: "description",
  descriptionpl: "descriptionPl",
  productdescriptionpl: "descriptionPl",
  polish_description: "descriptionPl",
  categoryid: "categoryId",
  category: "categoryId",
  subcategoryid: "subcategoryId",
  subcategory: "subcategoryId",
  make: "make",
  brand: "make",
  makebrand: "make",
  model: "model",
  modelchassis: "model",
  yearrange: "yearRange",
  years: "yearRange",
  year: "yearRange",
  modelyears: "yearRange",
  oemnumber: "oemNumber",
  oem: "oemNumber",
  oempartnumber: "oemNumber",
  position: "position",
  condition: "condition",
  finish: "finish",
  finishsurface: "finish",
  price: "price",
  tag: "tag",
  badge: "tag",
  tagbadge: "tag",
  image: "image",
  imageurl: "image",
  brochure: "brochure",
  brochureurl: "brochure",
  specifications: "specifications",
  specs: "specifications",
};

export function normalizeHeaderName(rawHeader: string): BulkProductColumn | null {
  const normalizedKey = String(rawHeader || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return HEADER_ALIASES[normalizedKey] || null;
}

export function serializeSpecifications(
  specs?: Array<{ name: string; value: string; order?: number }> | null
): string {
  if (!specs || !Array.isArray(specs) || specs.length === 0) return "";
  return specs
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((s) => ({
      name: String(s.name || "").trim(),
      value: String(s.value || "").trim(),
    }))
    .filter((s) => s.name && s.value)
    .map((s) => `${s.name}: ${s.value}`)
    .join(" | ");
}

export function parseSpecificationsCell(raw: unknown): {
  provided: boolean;
  explicitClear: boolean;
  specs: SpecItem[];
  error?: string;
} {
  if (raw === undefined || raw === null) {
    return { provided: false, explicitClear: false, specs: [] };
  }

  const str = String(raw).trim();
  if (!str) {
    return { provided: false, explicitClear: false, specs: [] };
  }

  if (str === "[]") {
    return { provided: true, explicitClear: true, specs: [] };
  }

  if (str.startsWith("[")) {
    try {
      const parsed = JSON.parse(str);
      if (!Array.isArray(parsed)) {
        return {
          provided: true,
          explicitClear: false,
          specs: [],
          error: "specifications JSON must be an array",
        };
      }
      const specs: SpecItem[] = [];
      for (let i = 0; i < parsed.length; i++) {
        const entry = parsed[i];
        const name = String(entry?.name || "").trim();
        const value = String(entry?.value || "").trim();
        if (!name || !value) {
          return {
            provided: true,
            explicitClear: false,
            specs: [],
            error: `specifications item #${i + 1} must have non-empty name and value`,
          };
        }
        specs.push({
          name,
          value,
          order: typeof entry?.order === "number" ? entry.order : i,
        });
      }
      return { provided: true, explicitClear: specs.length === 0, specs };
    } catch {
      return {
        provided: true,
        explicitClear: false,
        specs: [],
        error: "Invalid JSON in specifications column",
      };
    }
  }

  // Parse "Key: Value | Key2: Value2" format
  const segments = str
    .split("|")
    .map((seg) => seg.trim())
    .filter(Boolean);

  const specs: SpecItem[] = [];
  for (let i = 0; i < segments.length; i++) {
    const colonIdx = segments[i].indexOf(":");
    if (colonIdx === -1) {
      return {
        provided: true,
        explicitClear: false,
        specs: [],
        error: `Invalid specification format "${segments[i]}". Expected "Name: Value | Name2: Value2" or JSON array.`,
      };
    }
    const name = segments[i].slice(0, colonIdx).trim();
    const value = segments[i].slice(colonIdx + 1).trim();
    if (!name || !value) {
      return {
        provided: true,
        explicitClear: false,
        specs: [],
        error: `Specification "${segments[i]}" must include both name and value.`,
      };
    }
    specs.push({ name, value, order: i });
  }

  return { provided: true, explicitClear: false, specs };
}

export function isValidOptionalUrl(val: string): boolean {
  if (!val) return true;
  if (val.startsWith("/")) return true;
  try {
    const u = new URL(val);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export interface ParsedSpreadsheet {
  presentColumns: Set<BulkProductColumn>;
  rows: Array<{
    rowNumber: number;
    values: Partial<Record<BulkProductColumn, unknown>>;
  }>;
}

export function parseSpreadsheetBuffer(buffer: Buffer): ParsedSpreadsheet {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("Uploaded file contains no worksheets.");
  }

  const sheet = workbook.Sheets[firstSheetName];
  const rawMatrix: unknown[][] = XLSX.utils.sheet_to_json(sheet, {
    header: 1,
    defval: "",
    raw: true,
  });

  if (!rawMatrix || rawMatrix.length === 0) {
    throw new Error("Uploaded file is empty.");
  }

  const headerRow = rawMatrix[0] || [];
  const colIndexMap = new Map<number, BulkProductColumn>();
  const presentColumns = new Set<BulkProductColumn>();

  headerRow.forEach((cell, idx) => {
    const mapped = normalizeHeaderName(String(cell || ""));
    if (mapped && !colIndexMap.has(idx)) {
      colIndexMap.set(idx, mapped);
      presentColumns.add(mapped);
    }
  });

  if (!presentColumns.has("title") || !presentColumns.has("description")) {
    throw new Error(
      'Uploaded file must contain required columns "title" and "description". Please download the sample file for exact headers.'
    );
  }

  const rows: ParsedSpreadsheet["rows"] = [];

  for (let r = 1; r < rawMatrix.length; r++) {
    const rawRow = rawMatrix[r];
    if (!rawRow) continue;

    const isCompletelyBlank = rawRow.every(
      (cell) => cell === undefined || cell === null || String(cell).trim() === ""
    );
    if (isCompletelyBlank) continue;

    const values: Partial<Record<BulkProductColumn, unknown>> = {};
    colIndexMap.forEach((colName, idx) => {
      values[colName] = rawRow[idx];
    });

    rows.push({
      rowNumber: r + 1, // 1-based row number in Excel/CSV
      values,
    });
  }

  return { presentColumns, rows };
}

export function buildWorkbookBuffer(
  rows: Array<Record<string, unknown>>,
  format: "xlsx" | "csv",
  categoriesRef?: Array<{ id: number; name: string }>
): Buffer {
  const workbook = XLSX.utils.book_new();
  const productSheet = XLSX.utils.json_to_sheet(rows, {
    header: [...BULK_PRODUCT_HEADERS],
  });

  // Set sensible column widths for Excel readability
  productSheet["!cols"] = [
    { wch: 8 },  // id
    { wch: 42 }, // title
    { wch: 52 }, // description
    { wch: 12 }, // categoryId
    { wch: 16 }, // make
    { wch: 20 }, // model
    { wch: 14 }, // yearRange
    { wch: 26 }, // oemNumber
    { wch: 18 }, // position
    { wch: 22 }, // condition
    { wch: 16 }, // finish
    { wch: 10 }, // price
    { wch: 16 }, // tag
    { wch: 48 }, // image
    { wch: 56 }, // specifications
  ];

  XLSX.utils.book_append_sheet(workbook, productSheet, "Products");

  if (format === "xlsx" && categoriesRef && categoriesRef.length > 0) {
    const refRows = categoriesRef.map((c) => ({
      categoryId: c.id,
      categoryName: c.name,
    }));
    const refSheet = XLSX.utils.json_to_sheet(refRows, {
      header: ["categoryId", "categoryName"],
    });
    refSheet["!cols"] = [{ wch: 14 }, { wch: 38 }];
    XLSX.utils.book_append_sheet(workbook, refSheet, "Categories Reference");
  }

  if (format === "csv") {
    const csvText = XLSX.utils.sheet_to_csv(productSheet);
    return Buffer.from("\uFEFF" + csvText, "utf-8"); // UTF-8 BOM for Excel CSV compatibility
  }

  return XLSX.write(workbook, { type: "buffer", bookType: "xlsx" }) as Buffer;
}
