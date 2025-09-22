import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const variationCore = {
  name: z.string({
    required_error: "Name is required",
  }),
  sku: z.string({
    required_error: "SKU is required",
  }),
  type: z.string({
    required_error: "Type is required",
  }),
  barcode: z.string({
    required_error: "Barcode is required",
  }),
  measurementUnit: z.string({
    required_error: "Measurement unit is required",
  }),
  unitBuyingPrice: z.number().nonnegative().default(0).nullable().optional(),
  unitSellingPrice: z.number().nonnegative().default(0).nullable().optional(),
  mrp: z.number().nonnegative().default(0).nullable().optional(),
  inStock: z.number().int().nonnegative().default(0).nullable().optional(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  discountId: z.number().nullable().optional(),
  taxId: z.number().nullable().optional(),
  chargeId: z.number().nullable().optional(),
  itemId: z.number({
    required_error: "Item id is required",
  }),
};

// Create Variation schema (all required except optional fields)
const createVariationSchema = z.object({
  ...variationCore,
});

// Update Variation schema (all optional)
const updateVariationSchema = z.object({
  name: z.string().nullable().optional(),
  sku: z.string().nullable().optional(),
  type: z.string().nullable().optional(),
  barcode: z.string().nullable().optional(),
  measurementUnit: z.string().nullable().optional(),
  unitBuyingPrice: z.number().nonnegative().nullable().optional(),
  unitSellingPrice: z.number().nonnegative().nullable().optional(),
  mrp: z.number().nonnegative().nullable().optional(),
  inStock: z.number().int().nonnegative().nullable().optional(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  discountId: z.number().nullable().optional(),
  taxId: z.number().nullable().optional(),
  chargeId: z.number().nullable().optional(),
  itemId: z.number().nullable().optional(),
});

// Params schema for routes like /:id
const getVariationParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schema for Variation
const createVariationResponseSchema = z.object({
  id: z.number(),
  ...variationCore,
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Response for getAllVariations (array)
const getAllVariationsResponseSchema = z.array(createVariationResponseSchema);

// Delete response schema
const deleteVariationResponseSchema = z.object({
  message: z.string(),
});

const getVariationsByItemIdParamsSchema = z.object({
  itemId: z.string().regex(/^\d+$/, { message: "itemId must be a number" }),
});

// Exports
export {
  createVariationSchema,
  updateVariationSchema,
  getVariationParamsSchema,
  createVariationResponseSchema,
  getAllVariationsResponseSchema,
  deleteVariationResponseSchema,
  getVariationsByItemIdParamsSchema,
};
