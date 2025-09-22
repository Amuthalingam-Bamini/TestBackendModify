import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const exportSchema = z.object({
  fileName: z.string().min(1),
  sheet: z.string().min(1),
  status: z.string().nullable().optional(),
});

const exportResponseSchema = z.object({
  id: z.number(),
  fileName: z.string(),
  sheet: z.string(),
  status: z.string(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
});

const getAllExportsResponseSchema = z.array(exportResponseSchema);

const updateExportSchema = z.object({
  fileName: z.string().nullable().optional(),
  sheet: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
});

const getExportParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Export all schemas directly
export {
  exportSchema,
  exportResponseSchema,
  getAllExportsResponseSchema,
  updateExportSchema,
  getExportParamsSchema,
};
