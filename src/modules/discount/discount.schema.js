import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Core discount fields
const discountCore = {
  name: z.string().min(1, "Name is required"),
  description: z.string().nullable().optional(),
  percentage: z.number().min(0, "Percentage must be >= 0"),
  validFrom: z.union([isoDateString, z.date()]).nullable().optional(),
  expiresOn: z.union([isoDateString, z.date()]).nullable().optional(),
  days: z.string().nullable().optional(),
  buyDiscount: z.number().min(0).nullable().optional(),
};

// Create Discount schema
const createDiscountSchema = z.object({
  ...discountCore,
});

// Update Discount schema
const updateDiscountSchema = z.object({
  name: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  percentage: z.number().min(0).nullable().optional(),
  validFrom: z.union([isoDateString, z.date()]).nullable().optional(),
  expiresOn: z.union([isoDateString, z.date()]).nullable().optional(),
  days: z.string().nullable().optional(),
  buyDiscount: z.number().min(0).nullable().optional(),
});

// Params schema for :id
const getDiscountParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schema
const discountResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable().optional(),
  percentage: z.number(),
  validFrom: z.union([isoDateString, z.date()]).nullable().optional(),
  expiresOn: z.union([isoDateString, z.date()]).nullable().optional(),
  days: z.string().nullable().optional(),
  buyDiscount: z.number().nullable().optional(),
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

const getAllDiscountsResponseSchema = z.array(discountResponseSchema);

const deleteDiscountResponseSchema = z.object({
  message: z.string(),
});

// Exports
export {
  createDiscountSchema,
  updateDiscountSchema,
  getDiscountParamsSchema,
  discountResponseSchema,
  getAllDiscountsResponseSchema,
  deleteDiscountResponseSchema,
};
