import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Core schema for Payment
const paymentCore = {
  saleId: z.number({
    required_error: "Sale ID is required",
    invalid_type_error: "Sale ID must be a number",
  }),
  amount: z.number({
    required_error: "Amount is required",
    invalid_type_error: "Amount must be a number",
  }),
  balance: z.number({
    required_error: "balance is required",
    invalid_type_error: "Amount must be a number",
  }),
  paymentMethod: z.string({
    required_error: "Payment method is required",
  }),
  paymentDate: z.union([isoDateString, z.date()]).nullable().optional(),
};

// Schema to create a payment
const createPaymentSchema = z.object(paymentCore);

// Schema to update a payment (optional fields)
const updatePaymentSchema = z.object({
  saleId: z.number().nullable().optional(),
  amount: z.number().nullable().optional(),
  balance: z.number().nullable().optional(),
  paymentMethod: z.string().nullable().optional(),
  paymentDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Params for routes like `/payments/:id`
const getPaymentParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schema for a single payment
const paymentResponseSchema = z.object({
  id: z.number(),
  ...paymentCore,
  paymentDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Array response schema for getAllPayments
const getAllPaymentsResponseSchema = z.array(paymentResponseSchema);

// Schema for delete response
const deletePaymentResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createPaymentSchema,
  updatePaymentSchema,
  getPaymentParamsSchema,
  paymentResponseSchema,
  getAllPaymentsResponseSchema,
  deletePaymentResponseSchema,
};
