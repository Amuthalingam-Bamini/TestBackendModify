import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

const createLocationSchema = z.object({
  name: z.string(),
  phone: z.string(),
  addressLine1: z.string(),
  addressLine2: z.string().nullable().optional(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  postalCode: z.string(),
  taxRegistrationNumber: z.string(),
  companyRegistrationNumber: z.string(),
  status: z.string().nullable().optional(),
  approvalStatus: z.string().nullable().optional(),
});

const updateLocationSchema = createLocationSchema.partial();

const getLocationParamsSchema = z.object({
  id: z.string().regex(/^\d+$/),
});

const locationResponseSchema = createLocationSchema.extend({
  id: z.number(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
});

const locationInfoSchema = z.object({
  id: z.number(),
  name: z.string(),
  address: z.string(),
  phone: z.string(),
  status: z.string(),
  approvalStatus: z.string(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
});

const getAllLocationInfoResponseSchema = z.array(locationInfoSchema);

const deleteLocationResponseSchema = z.object({
  message: z.string(),
});

// Export all schemas directly
export {
  createLocationSchema,
  updateLocationSchema,
  getLocationParamsSchema,
  locationResponseSchema,
  getAllLocationInfoResponseSchema,
  deleteLocationResponseSchema
};
