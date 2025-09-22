import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Create schema: only accept these three fields on create
const createItemPriceChangeSchema = z.object({
  variationId: z.number(),
  newSellingPrice: z.number(),
  newBuyingPrice: z.number(),
});

// Update schema: allow partial update of all fields (optional)
const updateItemPriceChangeSchema = z.object({
  variationId: z.number().nullable().optional(),
  itemId: z.number().nullable().optional(),
  oldSellingPrice: z.number().nullable().optional(),
  oldBuyingPrice: z.number().nullable().optional(),
  newSellingPrice: z.number().nullable().optional(),
  newBuyingPrice: z.number().nullable().optional(),
  sellingDifference: z.number().nullable().optional(),
  buyingDifference: z.number().nullable().optional(),
});

// Params schema for routes with ID param
const getItemPriceChangeParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schema: full record returned from DB
const itemPriceChangeResponseSchema = z.object({
  id: z.number(),
  itemId: z.number(),
  oldSellingPrice: z.number(),
  oldBuyingPrice: z.number(),
  newSellingPrice: z.number(),
  newBuyingPrice: z.number(),
  sellingDifference: z.number(),
  buyingDifference: z.number(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  variationId: z.number(),
  item: z.object({ id: z.number(), name: z.string() }).nullable().optional(),
  variation: z.object({ id: z.number(), name: z.string() }).nullable().optional(),
});

// Summary schema for your summary endpoint
const priceChangeSummarySchema = z.object({
  item: z
    .object({
      name: z.string(),
    })
    .nullable().optional(),
  variation: z
    .object({
      name: z.string(),
    })
    .nullable().optional(),
  newSellingPrice: z.number(),
  newBuyingPrice: z.number(),
  oldSellingPrice: z.number(),
  oldBuyingPrice: z.number(),
  sellingDifference: z.number(),
  buyingDifference: z.number(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

const deleteResponseSchema = z.object({
  message: z.string()
});


// Export all schemas directly
export {
  createItemPriceChangeSchema,
  updateItemPriceChangeSchema,
  getItemPriceChangeParamsSchema,
  itemPriceChangeResponseSchema,
  priceChangeSummarySchema,
  deleteResponseSchema
};
