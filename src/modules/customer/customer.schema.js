import { z } from "zod/v4";


// Core fields for reuse
const customerCore = {
  name: z.string({
    required_error: "Name is required",
  }),
  email: z.string().email("Invalid email address").nullable().optional(),
  phone: z.string().nullable().optional(),
};

// Schema for creating a customer
const createCustomerSchema = z.object({
  ...customerCore,
});

// Schema for updating a customer (all fields optional)
const updateCustomerSchema = z.object({
  name: z.string().nullable().optional(),
  email: z.string().email("Invalid email address").nullable().optional(),
  phone: z.string().nullable().optional(),
});

// Schema for path parameters like `:id`
const getCustomerParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

// Schema for customer response
const createCustomerResponseSchema = z.object({
  id: z.number(),
  ...customerCore,
});

// Schema for array response (getAll)
const getAllCustomersResponseSchema = z.array(createCustomerResponseSchema);

// Schema for delete confirmation
const deleteCustomerResponseSchema = z.object({
  message: z.string(),
});

// Export
export {
  createCustomerSchema,
  updateCustomerSchema,
  getCustomerParamsSchema,
  createCustomerResponseSchema,
  getAllCustomersResponseSchema,
  deleteCustomerResponseSchema,
};
