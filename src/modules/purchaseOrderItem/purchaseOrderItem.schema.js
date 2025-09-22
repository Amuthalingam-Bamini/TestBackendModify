import { z } from "zod/v4";


// ✅ Input schema (minimal, only what user sends)
const poItemCreateBody = z.object({
  purchaseOrderId: z.number(),
  variationId: z.number(),
  quantity: z.number().min(1),
});

// ✅ Response schema (includes all computed/stored values)
const poItemResponse = z.object({
  id: z.number(),
  purchaseOrderId: z.number(),
  variationId: z.number(),
  quantity: z.number(),
  unitBuyingPrice: z.number(),
  unitSellingPrice: z.number(),
  mrp: z.number(),
  discount: z.number(),
  tax: z.number(),
  charge: z.number(),
  amount: z.number(),
});

const poItemListResponse = z.array(poItemResponse);

const poItemUpdateBody = z.object({
  quantity: z.number().min(1).nullable().optional(),
});

const poItemUrlParams = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be numeric" }),
});

const deleteResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  poItemCreateBody,
  poItemResponse,
  poItemListResponse,
  poItemUpdateBody,
  poItemUrlParams,
  deleteResponseSchema,
};
