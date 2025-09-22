import FastifyPkg from "fastify";
const { default: Fastify, FastifyRequest, FastifyReply } = FastifyPkg;
//import Fastify, { FastifyRequest, FastifyReply } from "fastify";
import fjwt from '@fastify/jwt';  // <-- fixed here
import fCookie from '@fastify/cookie';
import cors from "@fastify/cors";
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { userRoutes } from './modules/user/user.route.js';
import { variationRoutes } from './modules/variation/variation.route.js';
import { categoryRoutes } from './modules/category/category.route.js';
import { discountRoutes } from './modules/discount/discount.route.js';
import { taxRoutes } from './modules/tax/tax.route.js';
import { chargeRoutes } from './modules/charge/charge.route.js';
import { itemRoutes } from './modules/item/item.route.js';
import { customerRoutes } from './modules/customer/customer.route.js';
import { saleRoutes } from './modules/sale/sale.route.js';
import { saleItemRoutes } from './modules/saleItem/saleItem.route.js';
import { paymentRoutes } from './modules/payment/payment.route.js';
import cashDrawerRoutes from './modules/cashDrawer/cashDrawer.route.js';
import { cashDrawerTransactionRoutes } from './modules/cashDrawerTransaction/cashDrawerTransaction.route.js';
import { locationRoutes } from './modules/location/location.route.js';
import adminPaymentMethodRoutes from './modules/adminPaymentMethod/adminPaymentMethod.route.js';
import { employeeRoutes } from "./modules/employee/employee.route.js";
import { roleRoutes } from "./modules/employeeRole/employeeRole.route.js";
import employeeActivityRoutes from './modules/employeeActivity/employeeActivity.route.js';
import { vendorRoutes } from './modules/vendor/vendor.route.js';
import { purchaseOrderRoutes } from './modules/purchaseOrder/purchaseOrder.route.js';
import { purchaseOrderItemRoutes } from './modules/purchaseOrderItem/purchaseOrderItem.route.js';
import { transferOrderRoutes } from "./modules/transferOrder/transferOrder.route.js";
import { transferOrderItemRoutes } from "./modules/transferOrderItem/transferOrderItem.route.js";
import { grnOrderItemRoutes } from "./modules/grnOrderItem/grnOrderItem.route.js";
import { wasteManagementOrderRoutes } from "./modules/wasteManagementOrder/wasteManagementOrder.route.js";
import { wasteItemRoutes } from "./modules/wasteItem/wasteItem.route.js";
import { vendorReturnRoutes } from "./modules/vendorReturn/vendorReturn.route.js";
import { inventoryHistoryRoutes } from "./modules/inventoryHistory/inventoryHistory.route.js";
import { itemPriceChangeRoutes } from "./modules/itemPriceChange/itemPriceChange.route.js";
import inventoryRoutes from "./modules/inventory/inventory.route.js";
import { importRoutes } from "./modules/import/import.route.js";
import fastifyMultipart from "@fastify/multipart"; // <-- add this
import { receivePORoutes } from './modules/receivePurchaseOrder/receivePurchaseOrder.route.js';
import { grnRoutes } from './modules/grnOrder/grnOrder.route.js';
import { receivePaymentRoutes } from './modules/receivePurchaseOrderPayment/receivePurchaseOrderPayment.route.js';
import { adminProfileRoutes } from "./modules/adminProfile/adminProfile.route.js";
import { exportRoutes } from "./modules/export/export.route.js";

const fastify = Fastify({ logger: true });

// Set Zod compilers
fastify.setValidatorCompiler(validatorCompiler);
fastify.setSerializerCompiler(serializerCompiler);

await fastify.register(fCookie, {
  secret: process.env.COOKIE_SECRET,
  hook: 'preHandler',
});

await fastify.register(fjwt, {
  secret: process.env.JWT_SECRET,
  cookie: {
    cookieName: 'access_token',
    signed: false,
  },
});

await fastify.register(cors, {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
});



fastify.addHook('preHandler', (req, res, next) => {
  req.jwt = fastify.jwt; // make JWT methods available on request
  return next();
});


// ✅ Updated `authenticate` decorator
fastify.decorate('authenticate', async (request, reply) => {
  try {
    await request.jwtVerify(); // This handles both header and cookie
  } catch (err) {
    request.log.error(err);
    return reply.status(401).send({ message: 'Invalid or expired token' });
  }
});


// ✅ Admin-only decorator (no changes)
fastify.decorate('isAdmin', async (request, reply) => {
  if (!request.user || request.user.role !== "ADMIN") {
    return reply.status(403).send({ message: "Forbidden: Admins only" });
  }
});

fastify.register(fastifyMultipart, { attachFieldsToBody: true });

// Add root route
fastify.get('/', async (request, reply) => {
  return 'hello';
});

async function main() {
  try {
    // // Enable CORS (optional but recommended)
    // await fastify.register(cors, {
    //   origin: "*", // You can restrict this in production
    // });

    // Register routes with prefix
    fastify.register(userRoutes, { prefix: '/api/users' });
    fastify.register(variationRoutes, { prefix: '/api/variations' });
    fastify.register(categoryRoutes, { prefix: '/api/categories' });
    fastify.register(discountRoutes, { prefix: '/api/discounts' });
    fastify.register(taxRoutes, { prefix: '/api/taxes' });
    fastify.register(chargeRoutes, { prefix: '/api/charges' });
    fastify.register(itemRoutes, { prefix: '/api/items' });
    fastify.register(customerRoutes, { prefix: '/api/customers' });
    fastify.register(saleRoutes, { prefix: '/api/sales' });
    fastify.register(saleItemRoutes, { prefix: '/api/sale-items' });
    fastify.register(paymentRoutes, { prefix: '/api/payments' });
    fastify.register(cashDrawerRoutes, { prefix: '/api/cash-drawers' });
    fastify.register(cashDrawerTransactionRoutes, { prefix: '/api/cash-drawer-transactions' });
    fastify.register(locationRoutes, { prefix: '/api/locations' });
    fastify.register(adminPaymentMethodRoutes, { prefix: '/api/admin-payment-methods' });
    fastify.register(employeeRoutes, { prefix: "/api/employees" });
    fastify.register(roleRoutes, { prefix: "/api/roles" });
    fastify.register(employeeActivityRoutes, { prefix: '/api' });
    fastify.register(vendorRoutes, { prefix: '/api/vendors' });
    fastify.register(purchaseOrderRoutes, { prefix: '/api/purchase-orders' });
    fastify.register(purchaseOrderItemRoutes, { prefix: '/api/purchase-order-items' });
    fastify.register(transferOrderRoutes, { prefix: "/api/transfer-orders" });
    fastify.register(transferOrderItemRoutes, { prefix: "/api/transfer-order-items" });
    fastify.register(grnOrderItemRoutes, { prefix: "/api/grn-order-items" });
    fastify.register(wasteManagementOrderRoutes, { prefix: "/api/waste-orders" });
    fastify.register(wasteItemRoutes, { prefix: "/api/waste-items" });
    fastify.register(vendorReturnRoutes, { prefix: "/api/vendor-returns" });
    fastify.register(inventoryHistoryRoutes, { prefix: "/api/inventory-history" });
    fastify.register(itemPriceChangeRoutes, { prefix: "/api/item-price-changes" });
    fastify.register(inventoryRoutes, { prefix: "/api/inventory" });
    fastify.register(importRoutes, { prefix: "/api/imports" });
    fastify.register(receivePORoutes, { prefix: '/api/receive-po' });
    fastify.register(grnRoutes, { prefix: '/api/grn' });
    fastify.register(receivePaymentRoutes, { prefix: "/api/receive-payments" });
    fastify.register(adminProfileRoutes, { prefix: "/api/admin-profiles" });
    fastify.register(exportRoutes, { prefix: "/api/exports" });

    // Start the server
    const port = process.env.PORT || 3000;
    // await fastify.listen({ port: port });
    await fastify.listen({ port: port, host: '0.0.0.0' });

    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}

main();
