import { z } from "zod/v4";


const createWasteItemSchema = z.object({
  wasteOrderId: z.number(),
  variationId: z.number(),
  quantity: z.number().int().min(1),
  reason: z.string().min(1),
});

const updateWasteItemSchema = z.object({
  wasteOrderId: z.number().nullable().optional(),
  variationId: z.number().nullable().optional(),
  quantity: z.number().int().nullable().optional(),
  reason: z.string().nullable().optional(),
});

const getWasteItemParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response includes fields from Variation
const wasteItemResponseSchema = z.object({
  id: z.number(),
  wasteOrderId: z.number(),
  variationId: z.number(),
  currentStock: z.number().int(),
  buyingPrice: z.number(),     // from variation.unitBuyingPrice
  sellingPrice: z.number(),    // from variation.unitSellingPrice
  mrp: z.number(),
  adjustment: z.number().int(),
  quantity: z.number().int(),
  reason: z.string(),
});

const deleteWasteItemResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createWasteItemSchema,
  updateWasteItemSchema,
  getWasteItemParamsSchema,
  wasteItemResponseSchema,
  deleteWasteItemResponseSchema,
};
