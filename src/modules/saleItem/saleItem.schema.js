import { z } from "zod/v4";


const saleItemCore = {
  saleId: z.number().nullable().optional(),
  variationId: z.number().nullable().optional(),
  quantity: z.number().min(0),
  discountId: z.number().nullable().optional(),
  taxId: z.number().nullable().optional(),
};

const createSaleItemSchema = z.object({ ...saleItemCore });

const updateSaleItemSchema = z.object({ ...saleItemCore });

const getSaleItemParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

const saleItemResponseSchema = z.object({
  id: z.number(),
  unitPrice: z.number(),
  totalPrice: z.number(),
  ...saleItemCore,
});

const deleteResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createSaleItemSchema,
  updateSaleItemSchema,
  getSaleItemParamsSchema,
  saleItemResponseSchema,
  deleteResponseSchema
};
