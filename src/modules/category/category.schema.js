import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Core fields
const categoryCore = {
  name: z.string({
    required_error: "Name is required",
  }),
};

// Create Category schema
const createCategorySchema = z.object({
  ...categoryCore,
});

// Update Category schema (all fields optional)
const updateCategorySchema = z.object({
  name: z.string().nullable().optional(),
});

// Params schema for routes with :id
const getCategoryParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Response schema
const categoryResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
});

// Response schema for getAll - array of categories
const getAllCategoriesResponseSchema = z.array(categoryResponseSchema);

// Response for delete
const deleteCategoryResponseSchema = z.object({
  message: z.string(),
});

const variationResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  sku: z.string(),
  type: z.string(),
  barcode: z.string(),
  measurementUnit: z.string(),
  unitBuyingPrice: z.number(),
  unitSellingPrice: z.number(),
  mrp: z.number(),
  inStock: z.number(),
  expiredDate: z.union([isoDateString, z.date()]).nullable().optional(),
  createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
  modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  item: z.object({
    id: z.number(),
    name: z.string(),
    category: z.object({
      id: z.number(),
      name: z.string(),
    }),
  }),
});

const getAllVariationsResponseSchema = z.array(variationResponseSchema);


// Exports
export {
  createCategorySchema,
  updateCategorySchema,
  getCategoryParamsSchema,
  categoryResponseSchema,
  getAllCategoriesResponseSchema,
  deleteCategoryResponseSchema,
  variationResponseSchema,
  getAllVariationsResponseSchema,
};
