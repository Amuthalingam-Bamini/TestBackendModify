import { z } from "zod/v4";


// GRNOrder schema
const grnOrderSchema = z.object({
  id: z.number().nullable().optional(),
  status: z.string(),
  vendorName: z.string(),
  location: z.string(),
  createdBy: z.string(),
  paymentStatus: z.string(),
  purchaseOrderId: z.number().nullable().optional(),
  createdAt: z.string().nullable().optional(),
});

// GRNOrderItem schema
const grnOrderItemSchema = z.object({
  id: z.number().nullable().optional(),
  grnOrderId: z.number(),
  variationId: z.number(),
  buyingPrice: z.number(),
  sellingPrice: z.number(),
  mrp: z.number(),
  receiveStock: z.number(),
});

// Input schema for creating GRN with items
const createGRNSchema = grnOrderSchema.omit({ id: true, createdAt: true }).extend({
  items: z.array(grnOrderItemSchema.omit({ id: true, grnOrderId: true })),
});


// Response schema
const grnResponseSchema = grnOrderSchema.extend({
  items: z.array(grnOrderItemSchema),
});

// Response for GRNOrders by purchaseOrderId (array of GRNResponse)
const grnByPurchaseOrderResponseSchema = z.array(grnResponseSchema);

// Export all schemas directly
export {
  grnOrderSchema,
  grnOrderItemSchema,
  createGRNSchema,
  grnResponseSchema,
  grnByPurchaseOrderResponseSchema
};
