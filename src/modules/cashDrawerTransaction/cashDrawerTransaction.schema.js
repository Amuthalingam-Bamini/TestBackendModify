// 🟣 schema/cashDrawerTransaction.schema.js
import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const transactionTypeEnum = z.enum(["SALE", "REFUND"]);

const cashDrawerTransactionCore = {
  cashDrawerId: z.number(),
  saleId: z.number().nullable().optional(), // 🟣 Add saleId for refund linkage
  itemId: z.number().nullable().optional(),
  type: transactionTypeEnum,
  amount: z.number(),
  note: z.string().nullable().optional(),
};

const createCashDrawerTransactionSchema = z.object({
  cashDrawerId: z.number(),
  saleId: z.number().nullable().optional(),
  variationId: z.number().optional(),
  type: transactionTypeEnum.nullable().optional(), // 🟡 changed from required to optional
  itemId: z.number().nullable().optional(), // 🔴 ADD THIS LINE
  amount: z.number(),
  note: z.string().nullable().optional(),
});

const updateCashDrawerTransactionSchema = z.object({
  cashDrawerId: z.number().nullable().optional(),
  saleId: z.number().nullable().optional(), // 🟣 Add for update
  type: transactionTypeEnum.nullable().optional(),
  amount: z.number().nullable().optional(),
  note: z.string().nullable().optional(),
});

const getCashDrawerTransactionParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

const cashDrawerTransactionResponseSchema = z.object({
  id: z.number(),
  ...cashDrawerTransactionCore,
  createdAt: z.string().nullable().optional(),
});

const refundRequestSchema = z.object({
  referenceNumber: z.string(),
  returnedVariationId: z.number(),
  returnedQuantity: z.number().min(1),
  changedVariationId: z.number(),
  changedQuantity: z.number().min(0),
  paymentMethod: z.string(),
  paymentAmount: z.number().min(0),
  description: z.string().nullable().optional(),
});

const refundResponseSchema = refundRequestSchema.extend({
  saleId: z.number(),
  oldTotal: z.number(),
  newTotal: z.number(),
  balance: z.number(),
  amount: z.number(),
  type: z.literal("REFUND"),
});

const deleteResponseSchema = z.object({
  message: z.string(),
});


// Export all schemas directly
export {
  createCashDrawerTransactionSchema,
  updateCashDrawerTransactionSchema,
  getCashDrawerTransactionParamsSchema,
  cashDrawerTransactionResponseSchema,
  refundRequestSchema,
  refundResponseSchema,
  deleteResponseSchema
};
