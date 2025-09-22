import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Input schema for creating payment
const createReceivePaymentSchema = z.object({
  grnId: z.number(),
  paidAmount: z.number(),
  paymentMethod: z.string(),
});

// Response schema
const receivePaymentResponseSchema = z.object({
  id: z.number(),
  grnId: z.number(),
  amount: z.number(),
  paidAmount: z.number(),
  pendingAmount: z.number(),
  paymentStatus: z.string(),
  paymentMethod: z.string(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
  updatedAt: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Input schema for GRN payments
const receivedPaymentGrnSchema = z.object({
  grnId: z.coerce.number(),
});

// Response schema
const receivedPaymentGrnResponseSchema = z.object({
  grnId: z.number(),
  amount: z.number(),
  paidAmount: z.number(),
  pendingAmount: z.number(),
  paymentStatus: z.string(),
  paymentMethod: z.string(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
  updatedAt: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Export all schemas directly
export {
  createReceivePaymentSchema,
  receivePaymentResponseSchema,
  receivedPaymentGrnResponseSchema,
  receivedPaymentGrnSchema,
};
