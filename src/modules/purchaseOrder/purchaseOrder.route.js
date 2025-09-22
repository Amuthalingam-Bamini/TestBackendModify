import {
    createPurchaseOrderHandler,
    getAllPurchaseOrdersHandler,
    getPurchaseOrderHandler,
    updatePurchaseOrderHandler,
    deletePurchaseOrderHandler,
    purchaseOrdersInformationHandler,
    purchaseOrderSummaryHandler,
    getPOItemWiseProfitHandler,
    getTotalProfitInfoHandler,
    getAggregatedProfitInfoHandler,
  
  } from "./purchaseOrder.controller.js";
  import {
    createPOSchema,
    updatePOSchema,
    getPOParamsSchema,
    poResponseSchema,
    purchaseOrderSummarySchema,
    itemProfitInfoSchema,
    totalProfitInfoSchema,
    aggregatedProfitInfoSchema,
    deleteResponseSchema
  } from "./purchaseOrder.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function purchaseOrderRoutes(server) {
    // List
    server.get(
      "/",
      {
        preHandler: server.authenticate, // <-- add this to run authentication before handler
        schema: {
          response: {
            200: z.array(poResponseSchema),
          }
        }
      },
      getAllPurchaseOrdersHandler
    );
  
    // Create
    server.post(
      "/",
      {
        schema: {
          body: createPOSchema,
          response: {
            201: poResponseSchema,
          },
        },
      },
      createPurchaseOrderHandler
    );
  
    // Read
    server.get(
      "/:id",
      {
        schema: {
          params: getPOParamsSchema,
          response: {
            200: poResponseSchema,
          },
        },
      },
      getPurchaseOrderHandler
    );
  
    // Update
    server.put(
      "/:id",
      {
        preHandler: server.authenticate,
        schema: {
          params: getPOParamsSchema,
          body: updatePOSchema,
          response: {
            200: poResponseSchema,
          },
        },
      },
      updatePurchaseOrderHandler
    );
  
    // Delete
    server.delete(
      "/:id",
      {
        schema: {
          params: getPOParamsSchema,
          response: {
            200: deleteResponseSchema
          }
        }
      },
      deletePurchaseOrderHandler
    );

    server.get("/information", {
      preHandler: server.authenticate,
      handler: purchaseOrdersInformationHandler
    });

    server.get(
      "/summary",
      {
        preHandler: server.authenticate,
        schema: {
          response: {
            200: purchaseOrderSummarySchema,
          },
        },
      },
      purchaseOrderSummaryHandler
    );

    server.get("/item-wise-profit", {
      schema: {
        response: {
          200: z.array(itemProfitInfoSchema)
        }  
      },
    }, getPOItemWiseProfitHandler);
    
    server.get(
      "/total-profit-info",
      {
        schema: {
          response: {
            200: totalProfitInfoSchema,
          },
        },
      },
      getTotalProfitInfoHandler
    );

    server.get(
      "/aggregated-profit-info",
      {
        preHandler: server.authenticate,
        schema: {
          response: {
            200: z.array(aggregatedProfitInfoSchema),
            },
          },
      },
      getAggregatedProfitInfoHandler
    );

  }
  