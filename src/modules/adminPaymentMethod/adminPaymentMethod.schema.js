// ✅ src/modules/adminPaymentMethod/adminPaymentMethod.schema.js
import { z } from "zod/v4";


const paymentMethodEnum = z.enum([
  "CASH",
  "CREDIT",
  "SPLIT",
  "ONLINE",
  "OTHER",
  "WALLET",
  "NO_SALE"
]);

const createAdminPaymentMethodSchema = z.object({
  label: z.string(),
  paymentMethod: paymentMethodEnum,
  position: z.number().min(0),
});

const adminPaymentMethodResponseSchema = createAdminPaymentMethodSchema.extend({
  id: z.number(),
  createdAt: z.string(),
  modifiedAt: z.string(),
});

// Exports
export {
  createAdminPaymentMethodSchema,
  adminPaymentMethodResponseSchema,
};
