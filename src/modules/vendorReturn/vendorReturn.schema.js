import { z } from "zod/v4";


const vendorReturnItem = {
  variationId: z.number(),
  quantity: z.number(),
};

const vendorReturnBase = {
  vendorId: z.number(),
  returnReason: z.string(),
  note: z.string().nullable().optional(),
  items: z.array(z.object(vendorReturnItem)),
  status: z.string().nullable().optional(),
};

const createVendorReturnSchema = z.object(vendorReturnBase);

const updateVendorReturnSchema = z.object({
  returnReason: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  items: z.array(z.object(vendorReturnItem)).nullable().optional(),
  status: z.string().nullable().optional(),
});

const getVendorReturnParamsSchema = z.object({
  id: z.string().regex(/^\d+$/, { message: "ID must be a number" }),
});

const vendorReturnResponseSchema = z.object({
  id: z.number(),
  createdAt: z.string(),
  ...vendorReturnBase,
});

const deleteVendorReturnResponseSchema = z.object({ message: z.string() });

// Export all schemas directly
export {
  createVendorReturnSchema,
  updateVendorReturnSchema,
  getVendorReturnParamsSchema,
  vendorReturnResponseSchema,
  deleteVendorReturnResponseSchema,
};
