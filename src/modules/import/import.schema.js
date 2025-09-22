import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const uploadImportSchema = z.object({
  file: z.any(),
});

const getImportParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

const sheetStatsSchema = z.object({
  sheetName: z.string(),
  totalRecords: z.number(),
  errorLines: z.number(),
  failedRecords: z.number(),
  finishedRecords: z.number(),
  progress: z.number(),
});

const importResponseSchema = z.object({
  id: z.number(),
  fileName: z.string(),
  status: z.enum(["PROCESSING", "COMPLETED"]),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
  createdBy: z.number(),
  stats: z.array(sheetStatsSchema).nullable().optional(),
});

const importListResponseSchema = z.array(importResponseSchema);

// Export all schemas directly
export {
  uploadImportSchema,
  getImportParamsSchema,
  importResponseSchema,
  importListResponseSchema,
};
