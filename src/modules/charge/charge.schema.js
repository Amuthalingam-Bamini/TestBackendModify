import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const chargeCore = {
  name: z.string(),
  amount: z.number(),
  type: z.string(),
};

// Create schema
const createChargeSchema = z.object({ ...chargeCore });

// Update schema
const updateChargeSchema = z.object({
  name: z.string().nullable().optional(),
  amount: z.number().nullable().optional(),
  type: z.string().nullable().optional(),
});

// Params schema
const chargeParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schemas
const chargeResponseSchema = z.object({
  id: z.number(),
  ...chargeCore,
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});
const getAllChargesResponseSchema = z.array(chargeResponseSchema);
const deleteChargeResponseSchema = z.object({ message: z.string() });

// Export all schemas directly
export {
  createChargeSchema,
  updateChargeSchema,
  chargeParamsSchema,
  chargeResponseSchema,
  getAllChargesResponseSchema,
  deleteChargeResponseSchema,
};
