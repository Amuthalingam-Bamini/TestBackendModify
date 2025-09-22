import {
  createSaleSchema,
  createSaleResponseSchema,
  getSaleParamsSchema,
  updateSaleSchema,
  deleteSaleResponseSchema,
  createFullSaleSchema,
  getFullSaleResponseSchema,
  getFullSaleParamsSchema,
  saleInfoArraySchema,
  getOrderedDetailsResponseSchema,
  getPaymentDetailsResponseSchema,
  billingSchema,
  taxSummaryResponseSchema
} from "./sale.schema.js";
import {
  createSaleHandler,
  getAllSalesHandler,
  getSaleHandler,
  updateSaleHandler,
  deleteSaleHandler,
  getFullSaleHandler,
  createFullSaleHandler,
  getSaleInformationHandler,
  getOrderedDetailsHandler,
  getPaymentDetailsHandler,
  getTaxSplitUpDetailsHandler,
  getSalesSummaryHandler,
  getSalesSummaryByPaymentMethodHandler,
  getItemSalesSummaryHandler,
  getCategorySalesSummaryHandler,
  getEmployeeSalesSummaryHandler,
  getCustomerSalesSummaryHandler,
  getCustomerItemsHandler,
  getTaxSummaryHandler,
  billingHandler,
  getAllBillingHandler,
  getBillingByUserIdHandler
} from "./sale.controller.js";
import { z } from "zod/v4";

/**
 * @param {import('fastify').FastifyInstance} server
 */
export async function saleRoutes(server) {
  server.post("/", {
    schema: {
      body: createSaleSchema,
      response: {
        201: createSaleResponseSchema,
      },
    },
  }, createSaleHandler);

  server.get("/", {
    schema: {
      response: {
        200: z.array(createSaleResponseSchema),
      },
    },
  }, getAllSalesHandler);

  server.get("/:id", {
    schema: {
      params: getSaleParamsSchema,
      response: {
        200: createSaleResponseSchema,
      },
    },
  }, getSaleHandler);

  server.put("/:id", {
    schema: {
      params: getSaleParamsSchema,
      body: updateSaleSchema,
      response: {
        200: createSaleResponseSchema,
      },
    },
  }, updateSaleHandler);

  server.delete("/:id", {
    schema: {
      params: getSaleParamsSchema,
      response: {
        200: deleteSaleResponseSchema,
      },
    },
  }, deleteSaleHandler);

  server.post("/full", {
    schema: {
      body: createFullSaleSchema,
      response: {
        201: getFullSaleResponseSchema,
      },
    },
  }, createFullSaleHandler);

  // ✅ Modified this route to use correct param schema
  server.get("/full/:id", {
    schema: {
      params: getFullSaleParamsSchema, // ✅ Use new param schema
      response: {
        200: getFullSaleResponseSchema,
      },
    },
  }, getFullSaleHandler);

  server.get('/transaction', {
    preHandler: [server.authenticate, server.isAdmin], // protect route
    schema: {
      response: {
        200: saleInfoArraySchema, // expects { sales: [...] }
      },
    },
  }, getSaleInformationHandler);

  server.get("/ordered/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: getSaleParamsSchema,
      response: {
        200: getOrderedDetailsResponseSchema,
      },
    },
  }, getOrderedDetailsHandler);

  server.get("/payment/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: getSaleParamsSchema,
      response: {
        200: getPaymentDetailsResponseSchema,
      },
    },
  }, getPaymentDetailsHandler);
  
  server.get("/taxsplit/:id", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      params: getSaleParamsSchema,
      response: {
        200: z.object({
          saleId: z.number(),
          taxDetails: z.array(z.object({
            itemName: z.string(),
            taxName: z.string(),
            taxAmount: z.number(),
          })),
          totalTaxAmount: z.number(),
        }),
      },
    },
  }, getTaxSplitUpDetailsHandler);
  
  server.get("/summary", {
    preHandler: [server.authenticate],
  }, getSalesSummaryHandler);
  
  server.get("/paymentMethods", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getSalesSummaryByPaymentMethodHandler);
  
  server.get("/itemSales", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getItemSalesSummaryHandler);
  
  server.get("/categorySales", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getCategorySalesSummaryHandler);
  
  server.get("/employeeSales", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getEmployeeSalesSummaryHandler);
  
  server.get("/customerSales", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getCustomerSalesSummaryHandler);
  
  server.get("/customerItems", {
    preHandler: [server.authenticate, server.isAdmin],
  }, getCustomerItemsHandler);

  server.get("/taxes", {
    preHandler: [server.authenticate, server.isAdmin],
    schema: {
      description: "Tax Summary Report",
      tags: ["Sales", "Tax"],
      summary: "Tax summary with collected and non-taxable info",
      taxSummaryResponseSchema
    },
    handler: getTaxSummaryHandler,
  });

  server.post("/billing", {
    preHandler: [server.authenticate],
    schema: {
      body: billingSchema,
      response: {
        201: z.object({
          message: z.string(),
          billingId: z.number(),
        }),
      },
    },
    handler: billingHandler,
  });
  
  server.get('/billingResponse', {
   //preHandler: [server.authenticate], // ✅ Ensure user is authenticated
  }, getAllBillingHandler);
  
  server.get("/billingResponse/:userId", getBillingByUserIdHandler);
}

