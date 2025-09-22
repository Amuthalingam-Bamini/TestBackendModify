import {
    createSaleItemHandler,
    getAllSaleItemsHandler,
    getSaleItemByIdHandler,
    updateSaleItemHandler,
    deleteSaleItemHandler,
  } from "./saleItem.controller.js";
  
  import {
    createSaleItemSchema,
    saleItemResponseSchema,
    getSaleItemParamsSchema,
    updateSaleItemSchema,
    deleteResponseSchema 
  } from "./saleItem.schema.js";
  import { z } from "zod/v4";
  
  /**
   * @param {import('fastify').FastifyInstance} server
   */
  export async function saleItemRoutes(server) {
    server.post("/", {
      schema: {
        body: createSaleItemSchema,
        response: {
          201: saleItemResponseSchema,
        },
      },
    }, createSaleItemHandler);
  
    server.get("/", {
      schema: {
        response: {
          200: z.array(saleItemResponseSchema),
        },
      },
    }, getAllSaleItemsHandler);
  
    server.get("/:id", {
      schema: {
        params: getSaleItemParamsSchema,
        response: {
          200: saleItemResponseSchema,
        },
      },
    }, getSaleItemByIdHandler);
  
    server.put("/:id", {
      schema: {
        params: getSaleItemParamsSchema,
        body: updateSaleItemSchema,
        response: {
          200: saleItemResponseSchema,
        },
      },
    }, updateSaleItemHandler);
  
    server.delete(
      "/:id",
      {
        schema: {
          params: getSaleItemParamsSchema,
          response: {
            200: deleteResponseSchema, // ✅ Use Zod object directly
          },
        },
      },
      deleteSaleItemHandler
    );
  }
  
  