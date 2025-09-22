import { z } from "zod/v4";

// ISO 8601 date string validator
const isoDateString = z.string().refine(val => !isNaN(Date.parse(val)), {
  message: "Invalid ISO date string",
});

// Discount schema including optional fields
const discountSchema = z.union([
  z.object({
    id: z.number(),
    percentage: z.number(),
    name: z.string(),
    description: z.string().nullable().optional(),
    validFrom: z.union([isoDateString, z.date()]).nullable().optional(),
    expiresOn: z.union([isoDateString, z.date()]).nullable().optional(),
    days: z.string().nullable().optional(),
    buyDiscount: z.number().nullable().optional(),
    createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
    modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  }),
  z.null(),
]);

// Tax schema including optional fields
const taxSchema = z.union([
  z.object({
    id: z.number(),
    name: z.string(),
    type: z.string(),
    percentage: z.number(),
    createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
    modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
  }),
  z.null(),
]);

// Charge schema including optional fields
const chargeSchema = z.union([
  z.object({
    id: z.number(),
    name: z.string(),
    amount: z.number(),
    type: z.string().nullable().optional(),
    createdDate: z.union([isoDateString, z.date()]).nullable().optional(),
    modifiedDate: z.union([isoDateString, z.date()]).nullable().optional(),
    description: z.string().nullable().optional(),
  }),
  z.null(),
]);

// Input schema for Purchase Order item
const poItemInput = z.object({
  variationId: z.number(),
  quantity: z.number().int().min(1),
});

// PO Header input fields
const poHeaderInput = {
  vendorId: z.number(),
  shipToId: z.number(),
  expectedDelivery: z.union([isoDateString, z.date()]).nullable().optional(),
  poNumber: z.string(),
  invoiceNumber: z.string(),
  billingDate: z.union([isoDateString, z.date()]).nullable().optional(),
  category: z.string().nullable().optional(),
  note: z.string().nullable().optional(),
  status: z.string().nullable().optional(), // <-- added status field
  items: z.array(poItemInput).min(1),
};

// Output schema for Purchase Order item including variation details
const poItemOutput = poItemInput.extend({
  unitBuyingPrice: z.number(),
  unitSellingPrice: z.number(),
  mrp: z.number(),
  discount: z.number().nullable().optional(),
  tax: z.number().nullable().optional(),
  charge: z.number().nullable().optional(),
  amount: z.number(),

  variation: z.object({
    id: z.number(),
    name: z.string(),
    unitBuyingPrice: z.number().nullable().optional(),
    unitSellingPrice: z.number().nullable().optional(),
    mrp: z.number().nullable().optional(),
    inStock: z.number().nullable().optional(),

    tax: taxSchema.nullable().optional(),
    discount: discountSchema.nullable().optional(),
    charge: chargeSchema.nullable().optional(),

    item: z.object({
      id: z.number(),
      name: z.string(),
      description: z.string().nullable().optional(),
    }),
  }),
});

// Location schema for shipping address
const locationSchema = z.object({
  id: z.number(),
  name: z.string(),
  phone: z.string(),
  addressLine1: z.string(),
  addressLine2: z.string().nullable().optional(),
  city: z.string(),
  state: z.string(),
  country: z.string(),
  postalCode: z.string(),
});

// Vendor schema
const vendorSchema = z.object({
  id: z.number(),
  name: z.string(),
});

// Purchase Order schemas for create, update, params, response
const createPOSchema = z.object(poHeaderInput);
const updatePOSchema = createPOSchema.partial();
const getPOParamsSchema = z.object({ id: z.string().regex(/^\d+$/) });

const poResponseSchema = createPOSchema.extend({
  id: z.number(),
  createdAt: z.union([isoDateString, z.date()]).nullable().optional(),
  vendor: vendorSchema,
  shipTo: locationSchema,
  items: z.array(poItemOutput),
});

// Summary and profit schemas
const purchaseOrderSummarySchema = z.object({
  totalPurchases: z.number(),
  totalTransactions: z.number(),
  totalDiscounts: z.number(),
  totalTaxes: z.number(),
});

const itemProfitInfoSchema = z.object({
  itemName: z.string(),
  sellingPrice: z.number(),
  buyingPrice: z.number(),
  profit: z.number(),
  profitMargin: z.number(),
});

const totalProfitInfoSchema = z.object({
  totalSellingPrice: z.number(),
  totalBuyingPrice: z.number(),
  profit: z.number(),
  profitMargin: z.number(),
});

const aggregatedProfitInfoSchema = z.object({
  itemName: z.string(),
  totalBuyingPrice: z.number(),
  totalSellingPrice: z.number(),
  profit: z.number(),
  profitMargin: z.number(),
});

const deleteResponseSchema = z.object({
  message: z.string()
});

// Export all schemas directly
export {
  createPOSchema,
  updatePOSchema,
  getPOParamsSchema,
  poResponseSchema,
  purchaseOrderSummarySchema,
  itemProfitInfoSchema,
  totalProfitInfoSchema,
  aggregatedProfitInfoSchema,
  discountSchema,
  taxSchema,
  chargeSchema,
  poItemInput,
  poItemOutput,
  locationSchema,
  vendorSchema,
  deleteResponseSchema
};
