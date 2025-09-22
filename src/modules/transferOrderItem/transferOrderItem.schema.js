import { z } from "zod/v4";


/* --------- INPUT (client ⇢ server) -------------------- */
const createTransferOrderItemSchema = z.object({
  transferOrderId: z.number(),
  variationId: z.number(),
  currentStockSource: z.number().int().min(0),
  currentStockDest:   z.number().int().min(0),
  transferStock:      z.number().int().min(1),
});

const updateTransferOrderItemSchema = createTransferOrderItemSchema.partial();

/* --------- PARAMS ------------------------------------- */
const getTransferOrderItemParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, "id must be numeric"),
});

/* --------- RESPONSE ----------------------------------- */
const transferOrderItemSchema = createTransferOrderItemSchema.extend({
  id: z.number(),
});

const getAllTransferOrderItemsResponseSchema = z.array(transferOrderItemSchema);

const deleteResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createTransferOrderItemSchema,
  updateTransferOrderItemSchema,
  getTransferOrderItemParamsSchema,
  transferOrderItemSchema,
  getAllTransferOrderItemsResponseSchema,
  deleteResponseSchema
};
