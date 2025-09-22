import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// --- Core Transfer Order ---
const transferOrderCore = {
  shipFromId: z.number().int(),
  shipToId: z.number().int(),
  receiver: z.string(),
  note: z.string().nullable().optional(),
  status: z.enum(["Pending", "Approved", "Completed", "Cancelled","Received"]).default("Pending"),
};

// --- Variation Schema ---
const variationSchema = z.object({
  id: z.number(),
  name: z.string(),
  inStock: z.number().nullable().optional(),
});

// --- Transfer Order Item Schema ---
const transferOrderItemSchema = z.object({
  variationId: z.number(),
  transferStock: z.number().min(1, "transferStock must be at least 1"),
  currentStockSource: z.number().nullable().optional(),
  currentStockDest: z.number().nullable().optional(),
});

// --- Create/Update Schemas ---
const createTransferOrderSchema = z.object({
  shipFromId: z.number().int(),
  shipToId: z.number().int(),
  receiver: z.string(),
  note: z.string().nullable().optional(),
  items: z.array(transferOrderItemSchema),
});

// Request validation
const updateTransferOrderSchema = z.object({
  shipFromId: z.number().nullable().optional(),
  shipToId: z.number().nullable().optional(),
  receiver: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  status: z.enum(["Pending", "Approved", "Completed", "Cancelled","Received"]).nullable().optional(),
  items: z.array(transferOrderItemSchema).nullable().optional(),
});

// --- Params Schema ---
const getTransferOrderParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// --- Response Schemas ---
const transferOrderResponseSchema = z.object({
  id: z.number(),
  ...transferOrderCore,
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
  updatedAt: z.union([isoDateString, z.date()]).nullable().optional(),
  shipFrom: z.object({ id: z.number(), name: z.string() }).nullable().optional(),
  shipTo: z.object({ id: z.number(), name: z.string() }).nullable().optional(),
  items: z.array(
    transferOrderItemSchema.extend({
      id: z.number(),
      createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
      updatedAt: z.union([isoDateString, z.date()]).nullable().optional(),
      variation: variationSchema,
    })
  ),
});

const getAllTransferOrdersResponseSchema = z.array(transferOrderResponseSchema);

// Export all schemas directly
export {
  createTransferOrderSchema,
  updateTransferOrderSchema,
  getTransferOrderParamsSchema,
  transferOrderResponseSchema,
  getAllTransferOrdersResponseSchema,
};
