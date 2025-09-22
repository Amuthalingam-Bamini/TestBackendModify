import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const variationInputSchema = z.object({
  name: z.string(),
  sku: z.string().nullable().optional(),
  barcode: z.string().nullable().optional(),
  measurementUnit: z.string().nullable().optional(),
  type: z.string().nullable().optional(),
  unitBuyingPrice: z.number().nonnegative().default(0),
  unitSellingPrice: z.number().nonnegative().default(0),
  mrp: z.number().nonnegative().default(0),
  inStock: z.number().int().nonnegative().default(0),
  discountId: z.number().nullable().optional(),
  taxId: z.number().nullable().optional(),
  chargeId: z.number().nullable().optional(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

const createItemSchema = z.object({
  name: z.string(),
  sku: z.string(),
  description: z.string().nullable().optional(),
  inStock: z.number().int().nonnegative().nullable().optional(), 
  categoryId: z.number(),
  variations: z.array(variationInputSchema).nullable().optional(),
});

const updateItemSchema = createItemSchema.partial();

const variationResponseSchema = variationInputSchema.extend({
  id: z.number(), // ✅ variationId
});

const itemResponseSchema = createItemSchema.extend({
  id: z.number(),
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  inStock: z.number().int().nonnegative(),
  variations: z.array(variationResponseSchema).nullable().optional(),
});

const getItemParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be numeric"),
});

const lowStockVariationResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  barcode: z.string(),
  measurementUnit: z.string(),
  type: z.string(),
  unitBuyingPrice: z.number(),
  unitSellingPrice: z.number(),
  mrp: z.number(),
  inStock: z.number(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  item: z.object({
    id: z.number(),
    name: z.string(),
    sku: z.string(),
    description: z.string().nullable().optional(),
    inStock: z.number(),
    category: z.object({
      id: z.number(),
      name: z.string(),
    }),
  }),
});

const expiredVariationResponseSchema = z.object({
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
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  item: z.object({
    id: z.number(),
    name: z.string(),
    sku: z.string(),
    inStock: z.number(),
    description: z.string().nullable().optional(),
    createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
    modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
    category: z.object({
      id: z.number(),
      name: z.string(),
    }),
  }),
});

const variationSchema = z.object({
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
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

const inactiveItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  inStock: z.number(),
  description: z.string().nullable().optional(),
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  category: z.object({
    id: z.number(),
    name: z.string(),
  }),
  variations: z.array(variationSchema),
});

const dashboardItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  category: z.string().nullable(), // if category can be null
  variation: z.string().nullable(), // if variation can be null
  price: z.number(),
  inStock: z.number(),
});

const dashboardResponseSchema = z.array(dashboardItemSchema);

const inventoryItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  price: z.number(),
  createdDate:z.union([isoDateString, z.date()]).nullable().optional(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  inStock: z.number(),
  category: z.string().nullable(),
  variation: z.string().nullable(),
  discount: z.string().nullable(),
  tax: z.string().nullable(),
  charge: z.string().nullable()
});

// Export all schemas directly
export {
  createItemSchema,
  updateItemSchema,
  itemResponseSchema,
  getItemParamsSchema,
  lowStockVariationResponseSchema,
  expiredVariationResponseSchema,
  inactiveItemSchema,
  variationInputSchema,
  variationResponseSchema,
  variationSchema,
  dashboardItemSchema,
  dashboardResponseSchema,
  inventoryItemSchema
};
