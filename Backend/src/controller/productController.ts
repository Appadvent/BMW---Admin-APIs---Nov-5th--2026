import { Request, Response } from "express";
import { ProductDao } from "../dao/product.dao";
import { CategoryDao } from "../dao/category.dao";
import { SubcategoryDao } from "../dao/subcategory.dao";
import { RESPONSE_MESSAGES } from "../constants/response";
import { deleteFileFromMinIO } from "../utils/minioStorage";
import { bulkProductRowSchema } from "../validations/productValidation";
import {
  BULK_PRODUCT_HEADERS,
  BulkProductColumn,
  buildWorkbookBuffer,
  isValidOptionalUrl,
  parseSpecificationsCell,
  parseSpreadsheetBuffer,
  serializeSpecifications,
  SpecItem,
} from "../utils/productBulk.helper";

function toOptionalTrimmedString(val: unknown): string | null {
  if (val === undefined || val === null) return null;
  const s = String(val).trim();
  return s ? s : null;
}

async function translateBulkText(text: string, sl: "en" | "pl", tl: "en" | "pl"): Promise<string> {
  const trimmed = text?.trim();
  if (!trimmed) return "";
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url);
    if (!res.ok) return "";
    const data: any = await res.json();
    if (Array.isArray(data?.[0])) {
      return data[0].map((c: any) => c?.[0] || "").join("");
    }
    return "";
  } catch {
    return "";
  }
}

function parseOptionalPositiveInt(val: unknown, fieldName: string): {
  provided: boolean;
  value: number | null;
  error?: string;
} {
  if (val === undefined || val === null) {
    return { provided: false, value: null };
  }
  const str = String(val).trim();
  if (!str) {
    return { provided: false, value: null };
  }
  const num = Number(str);
  if (!Number.isInteger(num) || num <= 0) {
    return { provided: true, value: null, error: `${fieldName} must be a valid positive integer` };
  }
  return { provided: true, value: num };
}

function parseOptionalPrice(val: unknown): {
  provided: boolean;
  value: number | null;
  error?: string;
} {
  if (val === undefined || val === null) {
    return { provided: false, value: null };
  }
  if (typeof val === "number") {
    if (Number.isNaN(val) || val < 0) {
      return { provided: true, value: null, error: "price must be a valid non-negative number" };
    }
    return { provided: true, value: val };
  }
  const cleaned = String(val).replace(/[$€,\s]/g, "").trim();
  if (!cleaned) {
    return { provided: false, value: null };
  }
  const num = Number(cleaned);
  if (Number.isNaN(num) || num < 0) {
    return { provided: true, value: null, error: "price must be a valid non-negative number" };
  }
  return { provided: true, value: num };
}

function specsAreEqual(existingSpecs: SpecItem[], incomingSpecs: SpecItem[]): boolean {
  const cleanExisting = existingSpecs.filter((s) => s.name.trim() && s.value.trim());
  const cleanIncoming = incomingSpecs.filter((s) => s.name.trim() && s.value.trim());
  if (cleanExisting.length !== cleanIncoming.length) return false;
  for (let i = 0; i < cleanExisting.length; i++) {
    if (
      cleanExisting[i].name.trim() !== cleanIncoming[i].name.trim() ||
      cleanExisting[i].value.trim() !== cleanIncoming[i].value.trim()
    ) {
      return false;
    }
  }
  return true;
}

export const ProductController = {
  createProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        title,
        titlePl,
        description,
        descriptionPl,
        image,
        brochure,
        categoryId,
        subcategoryId,
        tag,
        oemNumber,
        make,
        model,
        yearRange,
        position,
        condition,
        price,
        finish,
        specifications,
      } = req.body;

      let resolvedCategoryId =
        categoryId !== undefined && categoryId !== null && categoryId !== ""
          ? Number(categoryId)
          : null;
      let resolvedSubcategoryId =
        subcategoryId !== undefined && subcategoryId !== null && subcategoryId !== ""
          ? Number(subcategoryId)
          : null;

      // Validate subcategory if provided
      if (resolvedSubcategoryId) {
        const subcategory = await SubcategoryDao.getSubcategoryById(resolvedSubcategoryId);
        if (!subcategory) {
          res.status(400).json({
            success: false,
            message: "Subcategory not found.",
          });
          return;
        }

        // If categoryId wasn't passed directly, infer from subcategory
        if (!resolvedCategoryId) {
          resolvedCategoryId = subcategory.categoryId;
        }
      }

      // Validate categoryId if provided
      if (resolvedCategoryId) {
        const categoryExists = await CategoryDao.getCategoryById(resolvedCategoryId);
        if (!categoryExists) {
          res.status(400).json({
            success: false,
            message: "Category not found.",
          });
          return;
        }
      }

      const product = await ProductDao.createProduct({
        title,
        titlePl: typeof titlePl === "string" && titlePl.trim() ? titlePl.trim() : null,
        description,
        descriptionPl: typeof descriptionPl === "string" && descriptionPl.trim() ? descriptionPl.trim() : null,
        image: typeof image === "string" ? image : undefined,
        brochure: typeof brochure === "string" ? brochure : undefined,
        tag: typeof tag === "string" && tag.trim() ? tag.trim() : null,
        oemNumber: typeof oemNumber === "string" && oemNumber.trim() ? oemNumber.trim() : undefined,
        make: typeof make === "string" && make.trim() ? make.trim() : undefined,
        model: typeof model === "string" && model.trim() ? model.trim() : undefined,
        yearRange: typeof yearRange === "string" && yearRange.trim() ? yearRange.trim() : undefined,
        position: typeof position === "string" && position.trim() ? position.trim() : undefined,
        condition: typeof condition === "string" && condition.trim() ? condition.trim() : undefined,
        price: price !== undefined && price !== null && price !== "" ? Number(price) : undefined,
        finish: typeof finish === "string" && finish.trim() ? finish.trim() : undefined,
        categoryId: resolvedCategoryId,
        subcategoryId: resolvedSubcategoryId,
        specifications: Array.isArray(specifications) ? specifications : undefined,
      });

      res.status(201).json({
        success: true,
        message: "Product created successfully.",
        data: product,
      });
    } catch (error: any) {
      if (error.message === "Product title already exists") {
        res.status(400).json({
          success: false,
          message: "Product title already exists.",
        });
        return;
      }

      console.error("Create Product Error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Internal Server Error",
      });
    }
  },

  getAllProducts: async (req: Request, res: Response): Promise<void> => {
    try {
      const search = req.query.search as string | undefined;
      const tag = req.query.tag as string | undefined;
      const make = req.query.make as string | undefined;
      const model = req.query.model as string | undefined;
      const oemNumber = (req.query.oemNumber || req.query.oem) as string | undefined;

      const categoryParam = req.query.categoryId || req.query.category;
      const categoryId =
        categoryParam !== undefined && categoryParam !== "" && !isNaN(Number(categoryParam))
          ? Number(categoryParam)
          : undefined;

      const subcategoryParam = req.query.subcategoryId || req.query.subcategory;
      const subcategoryId =
        subcategoryParam !== undefined && subcategoryParam !== "" && !isNaN(Number(subcategoryParam))
          ? Number(subcategoryParam)
          : undefined;

      const page = req.query.page ? Number(req.query.page) : 1;
      const limit = req.query.limit ? Number(req.query.limit) : 100;

      const { products, pagination } = await ProductDao.getAllProducts({
        page,
        limit,
        search,
        categoryId,
        subcategoryId,
        tag,
        make,
        model,
        oemNumber,
      });

      res.status(200).json({
        success: true,
        data: products,
        pagination,
      });
    } catch (error: any) {
      console.error("Get All Products Error:", error);
      res.status(500).json(RESPONSE_MESSAGES.ERROR.INTERNAL_SERVER_ERROR);
    }
  },

  getProductById: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const numId = Number(id);

      if (!id || isNaN(numId) || numId <= 0) {
        res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
        return;
      }

      const product = await ProductDao.getProductById(numId);

      if (!product) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: product,
      });
    } catch (error: any) {
      console.error("Get Product By ID Error:", error);
      res.status(500).json(RESPONSE_MESSAGES.ERROR.INTERNAL_SERVER_ERROR);
    }
  },

  updateProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const numId = Number(id);

      if (!id || isNaN(numId) || numId <= 0) {
        res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
        return;
      }

      const {
        title,
        titlePl,
        description,
        descriptionPl,
        image,
        brochure,
        categoryId,
        subcategoryId,
        tag,
        oemNumber,
        make,
        model,
        yearRange,
        position,
        condition,
        price,
        finish,
        specifications,
      } = req.body;

      const existingProduct = await ProductDao.getProductById(numId);

      if (!existingProduct) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      let resolvedCategoryId =
        categoryId !== undefined
          ? categoryId !== null && categoryId !== ""
            ? Number(categoryId)
            : null
          : existingProduct.categoryId;

      let resolvedSubcategoryId =
        subcategoryId !== undefined
          ? subcategoryId !== null && subcategoryId !== ""
            ? Number(subcategoryId)
            : null
          : existingProduct.subcategoryId;

      // Validate subcategoryId if provided and not null
      if (resolvedSubcategoryId) {
        const subcategory = await SubcategoryDao.getSubcategoryById(resolvedSubcategoryId);
        if (!subcategory) {
          res.status(400).json({
            success: false,
            message: "Subcategory not found.",
          });
          return;
        }

        if (!resolvedCategoryId) {
          resolvedCategoryId = subcategory.categoryId;
        }
      }

      // Validate categoryId if provided and not null
      if (resolvedCategoryId) {
        const categoryExists = await CategoryDao.getCategoryById(resolvedCategoryId);
        if (!categoryExists) {
          res.status(400).json({
            success: false,
            message: "Category not found.",
          });
          return;
        }
      }

      // If a new image URL is passed and differs from existing, delete old image from MinIO
      if (image !== undefined && existingProduct.image && existingProduct.image !== image) {
        await deleteFileFromMinIO(existingProduct.image);
      }
      
      if (brochure !== undefined && existingProduct.brochure && existingProduct.brochure !== brochure) {
        await deleteFileFromMinIO(existingProduct.brochure);
      }

      const updatedProduct = await ProductDao.updateProduct(Number(id), {
        title,
        titlePl: titlePl !== undefined ? (titlePl ? String(titlePl).trim() : null) : (existingProduct as any).titlePl,
        description,
        descriptionPl: descriptionPl !== undefined ? (descriptionPl ? String(descriptionPl).trim() : null) : (existingProduct as any).descriptionPl,
        image: image !== undefined ? (typeof image === "string" ? image : undefined) : existingProduct.image,
        brochure: brochure !== undefined ? (typeof brochure === "string" ? brochure : undefined) : existingProduct.brochure,
        tag: tag !== undefined ? (tag ? String(tag).trim() : null) : (existingProduct as any).tag,
        oemNumber: oemNumber !== undefined ? (oemNumber ? String(oemNumber).trim() : null) : (existingProduct as any).oemNumber,
        make: make !== undefined ? (make ? String(make).trim() : null) : (existingProduct as any).make,
        model: model !== undefined ? (model ? String(model).trim() : null) : (existingProduct as any).model,
        yearRange: yearRange !== undefined ? (yearRange ? String(yearRange).trim() : null) : (existingProduct as any).yearRange,
        position: position !== undefined ? (position ? String(position).trim() : null) : (existingProduct as any).position,
        condition: condition !== undefined ? (condition ? String(condition).trim() : null) : (existingProduct as any).condition,
        price: price !== undefined ? (price !== null && price !== "" ? Number(price) : null) : (existingProduct as any).price,
        finish: finish !== undefined ? (finish ? String(finish).trim() : null) : (existingProduct as any).finish,
        categoryId: resolvedCategoryId,
        subcategoryId: resolvedSubcategoryId,
        specifications: Array.isArray(specifications) ? specifications : undefined,
      });

      res.status(200).json({
        success: true,
        message: "Product updated successfully",
        data: updatedProduct,
      });
    } catch (error: any) {
      console.error("Update Product Error:", error);
      res.status(500).json({ success: false, message: error.message || "Internal Server Error" });
    }
  },

  deleteProduct: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const numId = Number(id);

      if (!id || isNaN(numId) || numId <= 0) {
        res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });
        return;
      }

      // 1. Find product first (to get image URL)
      const product = await ProductDao.getProductById(numId);
      if (!product) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      // 2. Delete product image and brochure from MinIO
      if (product.image) {
        await deleteFileFromMinIO(product.image);
      }
      if (product.brochure) {
        await deleteFileFromMinIO(product.brochure);
      }

      // 3. Delete all associated feature images from MinIO
      if (product.features && Array.isArray(product.features)) {
        for (const feat of product.features) {
          if (feat.image) {
            await deleteFileFromMinIO(feat.image);
          }
        }
      }

      // 4. Delete product from DB
      const deletedProduct = await ProductDao.deleteProduct(Number(id));

      if (!deletedProduct) {
        res.status(400).json({
          success: false,
          message: "Please delete associated features before deleting the product",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "Product deleted successfully",
        data: deletedProduct,
      });
    } catch (error: any) {
      console.error("Delete Product Error:", error);
      res.status(500).json(RESPONSE_MESSAGES.ERROR.INTERNAL_SERVER_ERROR);
    }
  },

  downloadBulkSample: async (req: Request, res: Response): Promise<void> => {
    try {
      const rawFormat = String(req.query.format || "xlsx").toLowerCase();
      const format: "xlsx" | "csv" = rawFormat === "csv" ? "csv" : "xlsx";

      const { categories } = await ProductDao.getBulkReferenceLookup();
      const firstCatId = categories[0]?.id ?? "";

      const sampleRows: Array<Record<string, unknown>> = [
        {
          id: "",
          title: "BMW G20 M-Sport Front Bumper Assembly [OEM 51118069362]",
          titlePl: "Kompletny zderzak przedni BMW G20 M-Sport [OEM 51118069362]",
          description:
            "Complete front bumper assembly for BMW 3 Series G20 with PDC sensor mounts and kidney grille provisions.",
          descriptionPl:
            "Kompletny przedni zderzak do BMW serii 3 G20 z mocowaniami czujników PDC i miejscem na atrapę chłodnicy.",
          categoryId: firstCatId,
          make: "BMW",
          model: "3 Series (G20)",
          yearRange: "2019-2023",
          oemNumber: "51118069362",
          position: "Front",
          condition: "Complete Assembly",
          finish: "Primed",
          price: 450,
          tag: "Featured",
          image: "https://minioapi.appadvent.in/i-mag/products/sample-bumper.jpg",
          specifications:
            "Brand / Make: BMW | Vehicle Model: 3 Series G20 | Material: OEM Polypropylene (PP)",
        },
        {
          id: "",
          title: "Toyota Camry (2018-2020) LED Headlight [OEM 81150-06E60]",
          titlePl: "Reflektor LED Toyota Camry (2018-2020) [OEM 81150-06E60]",
          description:
            "Full LED headlight assembly for Toyota Camry with integrated DRL and AFS support.",
          descriptionPl:
            "Kompletny reflektor Full LED do Toyota Camry ze zintegrowanymi światłami dziennymi DRL i obsługą AFS.",
          categoryId: firstCatId,
          make: "TOYOTA",
          model: "Camry",
          yearRange: "2018-2020",
          oemNumber: "81150-06E60 / 81110-06E60",
          position: "Front Left / Right",
          condition: "OEM Full Assembly",
          finish: "",
          price: "",
          tag: "Full LED",
          image: "https://minioapi.appadvent.in/i-mag/products/sample-headlight.jpg",
          specifications: "Lighting Technology: Full LED + AFS | QTY / BOX: 4",
        },
      ];

      const buffer = buildWorkbookBuffer(sampleRows, format, categories);
      const ext = format === "csv" ? "csv" : "xlsx";
      const contentType =
        format === "csv"
          ? "text/csv; charset=utf-8"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      res.setHeader("Content-Disposition", `attachment; filename="products-bulk-sample.${ext}"`);
      res.setHeader("Content-Type", contentType);
      res.status(200).send(buffer);
    } catch (error: any) {
      console.error("Download Bulk Sample Error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to generate sample template",
      });
    }
  },

  exportProducts: async (req: Request, res: Response): Promise<void> => {
    try {
      const rawFormat = String(req.query.format || "xlsx").toLowerCase();
      const format: "xlsx" | "csv" = rawFormat === "csv" ? "csv" : "xlsx";
      const search = req.query.search as string | undefined;
      const make = req.query.make as string | undefined;
      const categoryParam = req.query.categoryId;
      const categoryId =
        categoryParam !== undefined && categoryParam !== "" && !isNaN(Number(categoryParam))
          ? Number(categoryParam)
          : undefined;

      const [{ categories }, products] = await Promise.all([
        ProductDao.getBulkReferenceLookup(),
        ProductDao.getAllProductsForExport({ search, categoryId, make }),
      ]);

      const exportRows = products.map((p: any) => ({
        id: p.id,
        title: p.title ?? "",
        titlePl: p.titlePl ?? "",
        description: p.description ?? "",
        descriptionPl: p.descriptionPl ?? "",
        categoryId: p.categoryId ?? "",
        make: p.make ?? "",
        model: p.model ?? "",
        yearRange: p.yearRange ?? "",
        oemNumber: p.oemNumber ?? "",
        position: p.position ?? "",
        condition: p.condition ?? "",
        finish: p.finish ?? "",
        price: p.price ?? "",
        tag: p.tag ?? "",
        image: p.image ?? "",
        specifications: serializeSpecifications(p.specifications),
      }));

      const buffer = buildWorkbookBuffer(exportRows, format, categories);
      const dateStamp = new Date().toISOString().slice(0, 10);
      const ext = format === "csv" ? "csv" : "xlsx";
      const contentType =
        format === "csv"
          ? "text/csv; charset=utf-8"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      res.setHeader(
        "Content-Disposition",
        `attachment; filename="products-export-${dateStamp}.${ext}"`
      );
      res.setHeader("Content-Type", contentType);
      res.status(200).send(buffer);
    } catch (error: any) {
      console.error("Export Products Error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to export products",
      });
    }
  },

  bulkUploadProducts: async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({
          success: false,
          message: "Please upload an Excel (.xlsx, .xls) or CSV (.csv) file.",
        });
        return;
      }

      const ext = req.file.originalname.split(".").pop()?.toLowerCase() || "";
      if (!["xlsx", "xls", "csv"].includes(ext)) {
        res.status(400).json({
          success: false,
          message: "Unsupported file type. Please upload a .xlsx, .xls, or .csv file.",
        });
        return;
      }

      let parsed;
      try {
        parsed = parseSpreadsheetBuffer(req.file.buffer);
      } catch (parseErr: any) {
        res.status(400).json({
          success: false,
          message: parseErr.message || "Failed to parse spreadsheet file.",
        });
        return;
      }

      const { presentColumns, rows } = parsed;
      if (rows.length === 0) {
        res.status(400).json({
          success: false,
          message: "No product data rows found in the uploaded file.",
        });
        return;
      }

      const [{ categories, subcategories }, existingProducts] = await Promise.all([
        ProductDao.getBulkReferenceLookup(),
        ProductDao.getBulkExistingProductsSnapshot(),
      ]);

      const validCategoryIds = new Set(categories.map((c) => c.id));
      const subcategoryMap = new Map(subcategories.map((s) => [s.id, s]));

      const byId = new Map<number, (typeof existingProducts)[number]>();
      const byTitleLower = new Map<string, (typeof existingProducts)[number]>();
      for (const prod of existingProducts) {
        byId.set(prod.id, prod);
        byTitleLower.set(prod.title.trim().toLowerCase(), prod);
      }

      let created = 0;
      let updated = 0;
      let unchanged = 0;
      const errors: Array<{ row: number; title: string; error: string }> = [];

      for (const { rowNumber, values } of rows) {
        const rawTitle = toOptionalTrimmedString(values.title) || "";
        try {
          const parsedId = parseOptionalPositiveInt(values.id, "id");
          if (parsedId.error) {
            errors.push({ row: rowNumber, title: rawTitle, error: parsedId.error });
            continue;
          }

          const parsedCat = parseOptionalPositiveInt(values.categoryId, "categoryId");
          if (parsedCat.error) {
            errors.push({ row: rowNumber, title: rawTitle, error: parsedCat.error });
            continue;
          }

          const parsedSubcat = parseOptionalPositiveInt(values.subcategoryId, "subcategoryId");
          if (parsedSubcat.error) {
            errors.push({ row: rowNumber, title: rawTitle, error: parsedSubcat.error });
            continue;
          }

          const parsedPrice = parseOptionalPrice(values.price);
          if (parsedPrice.error) {
            errors.push({ row: rowNumber, title: rawTitle, error: parsedPrice.error });
            continue;
          }

          let resolvedCategoryId = parsedCat.value;
          const resolvedSubcategoryId = parsedSubcat.value;

          if (resolvedSubcategoryId !== null) {
            const sub = subcategoryMap.get(resolvedSubcategoryId);
            if (!sub) {
              errors.push({
                row: rowNumber,
                title: rawTitle,
                error: `Subcategory ID ${resolvedSubcategoryId} does not exist.`,
              });
              continue;
            }
            if (resolvedCategoryId !== null && sub.categoryId !== resolvedCategoryId) {
              errors.push({
                row: rowNumber,
                title: rawTitle,
                error: `Subcategory ID ${resolvedSubcategoryId} does not belong to Category ID ${resolvedCategoryId}.`,
              });
              continue;
            }
            if (resolvedCategoryId === null) {
              resolvedCategoryId = sub.categoryId;
            }
          }

          if (resolvedCategoryId !== null && !validCategoryIds.has(resolvedCategoryId)) {
            errors.push({
              row: rowNumber,
              title: rawTitle,
              error: `Category ID ${resolvedCategoryId} does not exist. Copy a valid ID from Category List.`,
            });
            continue;
          }

          const imageUrl = toOptionalTrimmedString(values.image);
          if (imageUrl && !isValidOptionalUrl(imageUrl)) {
            errors.push({
              row: rowNumber,
              title: rawTitle,
              error: "image must be a valid URL (http/https) or root path (/).",
            });
            continue;
          }

          const brochureUrl = toOptionalTrimmedString(values.brochure);
          if (brochureUrl && !isValidOptionalUrl(brochureUrl)) {
            errors.push({
              row: rowNumber,
              title: rawTitle,
              error: "brochure must be a valid URL (http/https) or root path (/).",
            });
            continue;
          }

          const specResult = parseSpecificationsCell(values.specifications);
          if (specResult.error) {
            errors.push({ row: rowNumber, title: rawTitle, error: specResult.error });
            continue;
          }

          let finalTitle = rawTitle;
          let finalTitlePl = toOptionalTrimmedString(values.titlePl) || "";
          let finalDesc = toOptionalTrimmedString(values.description) || "";
          let finalDescPl = toOptionalTrimmedString(values.descriptionPl) || "";

          if (finalTitle && !finalTitlePl) {
            finalTitlePl = (await translateBulkText(finalTitle, "en", "pl")) || finalTitle;
          } else if (finalTitlePl && !finalTitle) {
            finalTitle = (await translateBulkText(finalTitlePl, "pl", "en")) || finalTitlePl;
          }

          if (finalDesc && !finalDescPl) {
            finalDescPl = (await translateBulkText(finalDesc, "en", "pl")) || finalDesc;
          } else if (finalDescPl && !finalDesc) {
            finalDesc = (await translateBulkText(finalDescPl, "pl", "en")) || finalDescPl;
          }

          const candidatePayload = {
            id: parsedId.value,
            title: finalTitle,
            titlePl: finalTitlePl || null,
            description: finalDesc,
            descriptionPl: finalDescPl || null,
            categoryId: resolvedCategoryId,
            subcategoryId: resolvedSubcategoryId,
            make: toOptionalTrimmedString(values.make),
            model: toOptionalTrimmedString(values.model),
            yearRange: toOptionalTrimmedString(values.yearRange),
            oemNumber: toOptionalTrimmedString(values.oemNumber),
            position: toOptionalTrimmedString(values.position),
            condition: toOptionalTrimmedString(values.condition),
            finish: toOptionalTrimmedString(values.finish),
            price: parsedPrice.value,
            tag: toOptionalTrimmedString(values.tag),
            image: imageUrl,
            brochure: brochureUrl,
          };

          const { error: validationError } = bulkProductRowSchema.validate(candidatePayload, {
            abortEarly: true,
          });
          if (validationError) {
            errors.push({
              row: rowNumber,
              title: rawTitle,
              error: validationError.details[0].message,
            });
            continue;
          }

          // Match existing product by ID first, otherwise by title (case-insensitive)
          let existing: (typeof existingProducts)[number] | undefined;
          if (parsedId.value !== null) {
            existing = byId.get(parsedId.value);
            if (!existing) {
              errors.push({
                row: rowNumber,
                title: rawTitle,
                error: `Product ID ${parsedId.value} does not exist.`,
              });
              continue;
            }
            const conflictByTitle = byTitleLower.get(candidatePayload.title.toLowerCase());
            if (conflictByTitle && conflictByTitle.id !== existing.id) {
              errors.push({
                row: rowNumber,
                title: rawTitle,
                error: `Title "${candidatePayload.title}" already belongs to Product ID ${conflictByTitle.id}.`,
              });
              continue;
            }
          } else {
            existing = byTitleLower.get(candidatePayload.title.toLowerCase());
          }

          if (existing) {
            const updateData: Record<string, any> = {};
            let hasChanges = false;

            const hasCol = (col: BulkProductColumn) => presentColumns.has(col);

            if (candidatePayload.title !== existing.title.trim()) {
              updateData.title = candidatePayload.title;
              hasChanges = true;
            }
            if (candidatePayload.description !== existing.description.trim()) {
              updateData.description = candidatePayload.description;
              hasChanges = true;
            }
            if (candidatePayload.titlePl !== (existing.titlePl ?? null)) {
              updateData.titlePl = candidatePayload.titlePl;
              hasChanges = true;
            }
            if (candidatePayload.descriptionPl !== (existing.descriptionPl ?? null)) {
              updateData.descriptionPl = candidatePayload.descriptionPl;
              hasChanges = true;
            }

            const optionalStringFields: Array<
              "make" | "model" | "yearRange" | "oemNumber" | "position" | "condition" | "finish" | "tag"
            > = ["make", "model", "yearRange", "oemNumber", "position", "condition", "finish", "tag"];

            for (const field of optionalStringFields) {
              if (!hasCol(field)) continue;
              const incomingVal = candidatePayload[field];
              const existingVal = toOptionalTrimmedString(existing[field]);
              if (incomingVal !== existingVal) {
                updateData[field] = incomingVal;
                hasChanges = true;
              }
            }

            // Data-loss protection: preserve existing media URLs if cell is blank
            if (hasCol("image") && candidatePayload.image !== null) {
              if (candidatePayload.image !== (existing.image ?? null)) {
                updateData.image = candidatePayload.image;
                hasChanges = true;
              }
            }
            if (hasCol("brochure") && candidatePayload.brochure !== null) {
              if (candidatePayload.brochure !== (existing.brochure ?? null)) {
                updateData.brochure = candidatePayload.brochure;
                hasChanges = true;
              }
            }

            if (hasCol("price")) {
              const existingPrice = existing.price ?? null;
              if (candidatePayload.price !== existingPrice) {
                updateData.price = candidatePayload.price;
                hasChanges = true;
              }
            }

            if (hasCol("categoryId") || (hasCol("subcategoryId") && resolvedCategoryId !== null)) {
              const nextCatId = hasCol("categoryId")
                ? resolvedCategoryId
                : resolvedCategoryId ?? existing.categoryId;
              if ((nextCatId ?? null) !== (existing.categoryId ?? null)) {
                updateData.categoryId = nextCatId ?? null;
                hasChanges = true;
              }
            }

            if (hasCol("subcategoryId")) {
              if ((resolvedSubcategoryId ?? null) !== (existing.subcategoryId ?? null)) {
                updateData.subcategoryId = resolvedSubcategoryId ?? null;
                hasChanges = true;
              }
            }

            // Preserve existing specifications unless non-empty or explicit "[]"
            if (hasCol("specifications") && specResult.provided) {
              const existingSpecs = existing.specifications || [];
              if (!specsAreEqual(existingSpecs, specResult.specs)) {
                updateData.specifications = specResult.specs;
                hasChanges = true;
              }
            }

            if (!hasChanges) {
              unchanged++;
              continue;
            }

            const oldTitleLower = existing.title.trim().toLowerCase();
            await ProductDao.bulkUpdateProduct(existing.id, updateData);

            // Sync in-memory snapshot so repeated rows in the same file stay consistent
            if (oldTitleLower !== candidatePayload.title.toLowerCase()) {
              byTitleLower.delete(oldTitleLower);
            }
            const refreshedExisting = {
              ...existing,
              ...updateData,
              specifications:
                updateData.specifications !== undefined
                  ? updateData.specifications
                  : existing.specifications,
            };
            byId.set(existing.id, refreshedExisting);
            byTitleLower.set(refreshedExisting.title.trim().toLowerCase(), refreshedExisting);

            updated++;
          } else {
            const createdProduct = await ProductDao.createProduct({
              title: candidatePayload.title,
              titlePl: candidatePayload.titlePl,
              description: candidatePayload.description,
              descriptionPl: candidatePayload.descriptionPl,
              image: candidatePayload.image,
              brochure: candidatePayload.brochure,
              tag: candidatePayload.tag,
              oemNumber: candidatePayload.oemNumber,
              make: candidatePayload.make,
              model: candidatePayload.model,
              yearRange: candidatePayload.yearRange,
              position: candidatePayload.position,
              condition: candidatePayload.condition,
              price: candidatePayload.price,
              finish: candidatePayload.finish,
              categoryId: resolvedCategoryId,
              subcategoryId: resolvedSubcategoryId,
              specifications: specResult.specs.length > 0 ? specResult.specs : undefined,
            });

            const snapshotEntry = {
              id: createdProduct.id,
              title: createdProduct.title,
              titlePl: (createdProduct as any).titlePl ?? null,
              description: createdProduct.description,
              descriptionPl: (createdProduct as any).descriptionPl ?? null,
              image: createdProduct.image ?? null,
              brochure: createdProduct.brochure ?? null,
              tag: createdProduct.tag ?? null,
              oemNumber: createdProduct.oemNumber ?? null,
              make: createdProduct.make ?? null,
              model: createdProduct.model ?? null,
              yearRange: createdProduct.yearRange ?? null,
              position: createdProduct.position ?? null,
              condition: createdProduct.condition ?? null,
              price: createdProduct.price ?? null,
              finish: createdProduct.finish ?? null,
              categoryId: createdProduct.categoryId ?? null,
              subcategoryId: createdProduct.subcategoryId ?? null,
              specifications: specResult.specs,
            };
            byId.set(createdProduct.id, snapshotEntry);
            byTitleLower.set(createdProduct.title.trim().toLowerCase(), snapshotEntry);

            created++;
          }
        } catch (rowErr: any) {
          errors.push({
            row: rowNumber,
            title: rawTitle,
            error: rowErr?.message || "Unexpected error while saving row",
          });
        }
      }

      res.status(200).json({
        success: true,
        message: `Bulk upload complete: ${created} created, ${updated} updated, ${unchanged} unchanged, ${errors.length} failed.`,
        data: {
          totalRows: rows.length,
          created,
          updated,
          unchanged,
          failed: errors.length,
          errors,
          columns: [...BULK_PRODUCT_HEADERS],
        },
      });
    } catch (error: any) {
      console.error("Bulk Upload Products Error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Bulk upload failed",
      });
    }
  },
};
