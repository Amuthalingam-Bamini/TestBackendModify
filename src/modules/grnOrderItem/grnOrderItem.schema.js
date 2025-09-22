// grnOrderItem.schema.js
import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const createGRNOrderItemSchema = z.object({
  grnOrderId: z.number(),
  variationId: z.number(),
  receiveStock: z.number().int().nonnegative(),
});

const updateGRNOrderItemSchema = z.object({
  grnOrderId: z.number().nullable().optional(),
  variationId: z.number().nullable().optional(),
  receiveStock: z.number().int().nonnegative().nullable().optional(),
  buyingPrice: z.number().nonnegative().nullable().optional(),
  sellingPrice: z.number().nonnegative().nullable().optional(),
  mrp: z.number().nonnegative().nullable().optional(),
});

const getGRNOrderItemParamsSchema = z.object({
  id: z.string().regex(/^[0-9]+$/, "Id must be numeric"),
});

const grnOrderItemSchema = z.object({
  id: z.number(),
  grnOrderId: z.number(),
  variationId: z.number(),
  buyingPrice: z.number(),
  sellingPrice: z.number(),
  mrp: z.number(),
  receiveStock: z.number(),
  variation: z.object({
    id: z.number(),
    name: z.string(),
    sku: z.string(),
    type: z.string(),
    barcode: z.string(),
    measurementUnit: z.string(),
    unitBuyingPrice: z.number(),
    unitSellingPrice: z.number(),
    mrp: z.number(),
    inStock: z.number(),
    expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
    discountId: z.number().nullable().optional(),
    taxId: z.number().nullable().optional(),
    chargeId: z.number().nullable().optional(),
    itemId: z.number(),
    createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
    modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  }),
});

const getAllGRNOrderItemsResponseSchema = z.array(grnOrderItemSchema);

// Export all schemas directly
export {
  createGRNOrderItemSchema,
  updateGRNOrderItemSchema,
  getGRNOrderItemParamsSchema,
  grnOrderItemSchema,
  getAllGRNOrderItemsResponseSchema,
};
