import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const wasteOrderCore = {
  shipTo: z.string().nullable().optional(),
  approver: z.string().nullable().optional(),
  orderDate: z.union([isoDateString, z.date()]).nullable().optional(),
  notes: z.string().nullable().optional(),
  status: z.string().nullable().optional(), 
};

const wasteItemCore = {
  variationId: z.number(),
  currentStock: z.number(),
  buyingPrice: z.number(),
  mrp: z.number(),
  sellingPrice: z.number(),
  adjustmentStock: z.number(),
  reason: z.string(),
};

// ================= WASTE ITEM SCHEMAS =================
const createWasteItemSchema = z.object({ ...wasteItemCore });

const wasteItemResponseSchema = z.object({
  id: z.number(),
  wasteOrderId: z.number(),
  ...wasteItemCore,
});

const updateWasteItemSchema = z.object({
  id: z.number().optional(), // existing items must have id, new items optional
  variationId: z.number().nullable().optional(),
  currentStock: z.number(),
  buyingPrice: z.number(),
  mrp: z.number(),
  sellingPrice: z.number(),
  adjustmentStock: z.number(),
  reason: z.string(),
});

// ================= WASTE ORDER SCHEMAS =================
const createWasteOrderSchema = z.object({
  ...wasteOrderCore,
  items: z.array(createWasteItemSchema).min(1, "At least one item is required"),
});

const updateWasteOrderSchema = z.object({
  ...wasteOrderCore,
  items: z.array(
    z.object({
      id: z.number().optional(), // optional since we delete/recreate anyway
      variationId: z.number(),
      currentStock: z.number(),
      buyingPrice: z.number(),
      mrp: z.number(),
      sellingPrice: z.number(),
      adjustmentStock: z.number(),
      reason: z.string().nullable().optional(),
    })
  ).nullable().optional(),
});


const wasteOrderResponseSchema = z.object({
  id: z.number(),
  ...wasteOrderCore,
  items: z.array(wasteItemResponseSchema),
});

const receivedWasteOrderSchema = z.object({
  id: z.number(),
});

const receivedWasteOrderResponseSchema = z.object({
  id: z.number(),
  status: z.string(),
  items: z.array(
    z.object({
      id: z.number(),
      variationId: z.number(),
      adjustmentStock: z.number(),
    })
  ),
});

// Response schema with full nested details
const wasteOrderFullResponseSchema = z.object({
  id: z.number(),
  shipTo: z.string().nullable().optional(),
  approver: z.string().nullable().optional(),
  orderDate: z.union([isoDateString, z.date()]).nullable().optional(),
  notes: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  items: z.array(
    z.object({
      id: z.number(),
      wasteOrderId: z.number(),
      adjustmentStock: z.number(),
      reason: z.string(),
      buyingPrice: z.number(),
      mrp: z.number(),
      sellingPrice: z.number(),
      currentStock: z.number(),
      Variation: z.object({
        id: z.number(),
        name: z.string(),
        sku: z.string(),
        unitBuyingPrice: z.number(),
        unitSellingPrice: z.number(),
        mrp: z.number(),
        inStock: z.number(),
        item: z.object({
          id: z.number(),
          name: z.string(),
          sku: z.string(),
        }).nullable().optional(),
        discount: z.object({
          id: z.number().optional(),
          name: z.string().optional(),
          percentage: z.number().optional(),
        }).nullable().optional(),
        tax: z.object({
          id: z.number(),
          name: z.string(),
          percentage: z.number(),
        }).nullable().optional(),
        charge: z.object({
          id: z.number(),
          name: z.string(),
          amount: z.number(),
        }).nullable().optional(),
      }).nullable().optional(),
    })
  ),
});

// Export all schemas directly
export {
  createWasteOrderSchema,
  updateWasteOrderSchema,
  wasteOrderResponseSchema,
  createWasteItemSchema,
  updateWasteItemSchema,
  wasteItemResponseSchema,
  receivedWasteOrderResponseSchema,
  receivedWasteOrderSchema,
  wasteOrderFullResponseSchema
};
