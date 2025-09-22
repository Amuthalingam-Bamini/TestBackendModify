import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});


// Enum matching your Prisma schema
const cashDrawerStatusEnum = z.enum(["OPEN", "CLOSED", "SUSPENDED"]);

// Create Cash Drawer Schema
const createCashDrawerSchema = z.object({
  userId: z.number({
    required_error: "userId is required",
  }),
});

// All Cash Drawer Summary Schema (as plain JSON Schema)
const allCashDrawerSummarySchema = z.array(
  z.object({
    id: z.number(),
    status: z.string(),
    openingDetails: z.string(),
    closingDetails: z.string().nullable(),
    openingBalance: z.number(),
    closingBalance: z.number().nullable(),
  })
);


// Close Cash Drawer Schema
const closeCashDrawerSchema = z.object({
  status: z.enum(["CLOSED"]), // Optional: even this could be auto-set
});

// Response Schema
const cashDrawerResponseSchema = z.object({
  id: z.number(),
  userId: z.number(),
  openedAt:  z.union([isoDateString, z.date()]).nullable().optional(),
  closedAt:  z.union([isoDateString, z.date()]).nullable().optional(),
  openingBalance: z.number(),
  closingBalance: z.number().nullable().optional(),
  status: cashDrawerStatusEnum,
});

// Params Schema
const getCashDrawerParamsSchema = z.object({
  id: z.string().regex(/^\d+$/),
});

// ✅ Zod schema for cashDrawerShifts response (must be included only once!)
const cashDrawerShiftsSchema = z.array(
  z.object({
    description: z.string(),
    type: z.string(),
    amount: z.number(),
    employee: z.string(),
    paymentMethod: z.string().nullable().optional(), // optional in case some transactions don't have payments
    createdDate:  z.union([isoDateString, z.date()]).nullable().optional(),
  })
);

// ✅ Update Cash Drawer Schema (optional fields)
const updateCashDrawerSchema = z.object({
  openingBalance: z.number().nonnegative().nullable().optional(),
  closingBalance: z.number().nonnegative().nullable().optional(),
  status: cashDrawerStatusEnum.nullable().optional(),
  closedAt:  z.union([isoDateString, z.date()]).nullable().optional(),
});

const accessCashDrawerSchema = z.object({
  cashDrawerId: z.number({ required_error: "cashDrawerId is required" }),
  openingBalance: z.number().nonnegative().nullable().optional(),
});

const accessCashDrawerResponseSchema = z.object({
  id: z.number(),
  userId: z.number(),
  openedAt: z.string(),
  status: z.string(),
  openingBalance: z.number(),
});
// ✅ Export all
export {
  createCashDrawerSchema,
  closeCashDrawerSchema,
  cashDrawerResponseSchema,
  getCashDrawerParamsSchema,
  cashDrawerShiftsSchema,
  updateCashDrawerSchema,
  allCashDrawerSummarySchema,
  accessCashDrawerSchema,
  accessCashDrawerResponseSchema,
};


