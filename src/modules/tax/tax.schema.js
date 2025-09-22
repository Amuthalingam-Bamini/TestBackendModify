import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});


// Core fields for Tax
const taxCore = {
  name: z.string({
    required_error: "Name is required",
  }),
  type: z.string({
    required_error: "Type is required",
  }), // e.g. "percentage", "fixed"
  percentage: z.number({
    required_error: "Percentage is required",
  }),
};

// Create Tax Schema
const createTaxSchema = z.object({
  ...taxCore,
});

// Update Tax Schema (all optional)
const updateTaxSchema = z.object({
  name: z.string().nullable().optional(),
  type: z.string().nullable().optional(),
  percentage: z.number().nullable().optional(),
});

// Params schema for routes with :id
const getTaxParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Tax response schema
const taxResponseSchema = z.object({
  id: z.number(),
  ...taxCore,
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Array response for getAll
const getAllTaxesResponseSchema = z.array(taxResponseSchema);

// Delete response schema
const deleteTaxResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createTaxSchema,
  updateTaxSchema,
  getTaxParamsSchema,
  taxResponseSchema,
  getAllTaxesResponseSchema,
  deleteTaxResponseSchema,
};
